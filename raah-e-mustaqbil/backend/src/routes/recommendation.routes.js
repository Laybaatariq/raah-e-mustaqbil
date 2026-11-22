import { Router } from 'express';
import { z } from 'zod';
import { careerQuestions } from '../data/mockCareers.js';
import { validate } from '../middleware/validate.js';
import { Career } from '../models/Career.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { answersSchema, recommendCareers } from '../services/careerRecommender.js';
import { analyzeSkillGap, skillGapSummary } from '../services/skillGap.js';
import { buildDetail, rankOptions } from '../services/futureSimulator.js';
import { futurePaths } from '../data/futurePaths.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const skillGapQuery = z.object({
  career: z.string().trim().min(1, 'Career is required.').max(60),
});

const futureQuery = z.object({
  career: z.string().trim().min(1).max(60).optional(),
});

// GET /api/student/recommendations/career/questions
router.get('/career/questions', (req, res) => {
  res.json({ questions: careerQuestions });
});

// POST /api/student/recommendations/career
// Saves the answers so the future simulator uses the same ones.
router.post(
  '/career',
  validate(answersSchema),
  asyncHandler(async (req, res) => {
    await StudentProfile.updateOne(
      { user: req.user._id },
      { $set: { careerAnswers: req.body } },
      { upsert: true }
    );
    res.json(await recommendCareers(req.user, req.body));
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
// Without ?career: the option cards. With ?career=ai-engineer: one simulated journey.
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
        source: 'live',
      });
    }

    const careerDoc = careerDocs.find((d) => d.careerId === req.query.career);
    if (!careerDoc) throw new ApiError(404, 'This career does not have a simulated path yet.');

    res.json(buildDetail(careerDoc, profile, answers));
  })
);

export default router;