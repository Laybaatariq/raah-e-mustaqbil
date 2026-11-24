import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { careerQuestions } from '../data/mockCareers.js';
import { futurePaths } from '../data/futurePaths.js';
import { validate } from '../middleware/validate.js';
import { Career } from '../models/Career.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { answersSchema, recommendCareers } from '../services/careerRecommender.js';
import { analyzeSkillGap, skillGapSummary } from '../services/skillGap.js';
import { buildDetail, rankOptions } from '../services/futureSimulator.js';
import { narrateJourney } from '../services/futureNarrative.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

// Each student gets 20 AI-backed requests per 15 minutes. Keyed by user, not IP.
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id || req.ip),
  message: { error: 'Too many requests. Please wait a few minutes and try again.' },
});

const skillGapQuery = z.object({
  career: z.string().trim().min(1, 'Career is required.').max(60),
});

const futureQuery = z.object({
  career: z.string().trim().min(1).max(60).optional(),
});

const targetSchema = z.object({
  careerId: z.string().trim().min(1, 'Career is required.').max(60),
});

// GET /api/student/recommendations/career/questions
router.get('/career/questions', (req, res) => {
  res.json({ questions: careerQuestions });
});

// POST /api/student/recommendations/career
// Saves the answers (latest) and a summary (history).
router.post(
  '/career',
  aiLimiter,
  validate(answersSchema),
  asyncHandler(async (req, res) => {
    const result = await recommendCareers(req.user, req.body);

    await StudentProfile.updateOne(
      { user: req.user._id },
      {
        $set: { careerAnswers: req.body },
        $push: {
          careerHistory: {
            $each: [
              {
                createdAt: new Date(),
                answers: req.body,
                topId: result.top?.id,
                topTitle: result.top?.title,
                topMatch: result.top?.match,
              },
            ],
            $slice: -10,
          },
        },
      },
      { upsert: true }
    );

    res.json(result);
  })
);

// GET /api/student/recommendations/career/history
// Newest first. Summaries only, so the list stays small.
router.get(
  '/career/history',
  asyncHandler(async (req, res) => {
    const profile = await StudentProfile.findOne({ user: req.user._id }).select('careerHistory').lean();
    const items = (profile?.careerHistory || [])
      .map((h) => ({
        id: String(h._id),
        createdAt: h.createdAt,
        topId: h.topId,
        topTitle: h.topTitle,
        topMatch: h.topMatch,
      }))
      .reverse();
    res.json({ items });
  })
);

// PUT /api/student/recommendations/target
router.put(
  '/target',
  validate(targetSchema),
  asyncHandler(async (req, res) => {
    const exists = await Career.exists({ careerId: req.body.careerId });
    if (!exists) throw new ApiError(404, 'Career not found.');

    await StudentProfile.updateOne(
      { user: req.user._id },
      { $set: { targetCareerId: req.body.careerId } },
      { upsert: true }
    );
    res.json({ targetCareerId: req.body.careerId });
  })
);

// GET /api/student/recommendations/skill-gap?career=software-engineer
router.get(
  '/skill-gap',
  validate(skillGapQuery, 'query'),
  asyncHandler(async (req, res) => {
    const careerDoc = await Career.findOne({ careerId: req.query.career }).lean();
    if (!careerDoc) throw new ApiError(404, 'Career not found.');

    const requirements = careerDoc.data?.skillRequirements || [];
    if (!requirements.length) {
      throw new ApiError(404, 'Skill requirements are not available for this career yet.');
    }

    const profile = await StudentProfile.findOne({ user: req.user._id }).lean();
    const result = analyzeSkillGap(requirements, profile?.skillLevels || []);
    const summary = await skillGapSummary(careerDoc.title, result);

    res.json({
      careerId: careerDoc.careerId,
      title: careerDoc.title,
      match: careerDoc.baseMatch,
      ...result,
      summary,
      generatedAt: new Date().toISOString(),
      source: 'live',
    });
  })
);

// GET /api/student/recommendations/future-simulator
// Without ?career: option cards. With ?career=ai-engineer: one journey, with AI notes if enabled.
router.get(
  '/future-simulator',
  validate(futureQuery, 'query'),
  asyncHandler(async (req, res) => {
    const careerDocs = await Career.find({ careerId: { $in: Object.keys(futurePaths) } }).lean();
    if (!careerDocs.length) {
      throw new ApiError(503, 'Career data is not loaded yet. Ask the admin to run the seed script.');
    }

    const profile = await StudentProfile.findOne({ user: req.user._id }).lean();
    const answers = profile?.careerAnswers || {};

    if (!req.query.career) {
      return res.json({
        options: rankOptions(careerDocs, answers),
        answersSaved: Boolean(profile?.careerAnswers),
        targetCareerId: profile?.targetCareerId || null,
        source: 'live',
      });
    }

    const careerDoc = careerDocs.find((d) => d.careerId === req.query.career);
    if (!careerDoc) throw new ApiError(404, 'This career does not have a simulated path yet.');

    const journey = buildDetail(careerDoc, profile, answers);
    res.json(await narrateJourney(journey, careerDoc, profile, answers));
  })
);

export default router;