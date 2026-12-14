import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { CareerInterview } from '../models/CareerInterview.js';
import { SavedCareer } from '../models/SavedCareer.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  CAREER_IDS, SUBJECT_KEYS, INTEREST_KEYS, GOAL_KEYS, LEVEL_KEYS, GROUP_KEYS,
  WORK_STYLE_KEYS, ENVIRONMENT_KEYS, MARKS_KEYS,
} from '../utils/careerCatalog.js';
import { buildRecommendations, normaliseAnswers } from '../utils/careerEngine.js';
import { chatTurn, explainRecommendations } from '../utils/careerChat.js';
import { isAiEnabled } from '../utils/gemini.js';

const HISTORY_LIMIT = 20; // interviews kept per student

const interviewSchema = z
  .object({
    level: z.enum(LEVEL_KEYS),
    group: z.enum(GROUP_KEYS),
    marks: z.enum(MARKS_KEYS),
    strongSubjects: z.array(z.enum(SUBJECT_KEYS)).min(1, 'Pick at least one strong subject.').max(3),
    weakSubjects: z.array(z.enum(SUBJECT_KEYS)).max(2).default([]),
    interests: z.array(z.enum(INTEREST_KEYS)).min(1, 'Pick at least one interest.').max(5),
    about: z.string().trim().max(400).default(''),
    workStyle: z.enum(WORK_STYLE_KEYS),
    environment: z.enum(ENVIRONMENT_KEYS),
    goals: z.array(z.enum(GOAL_KEYS)).min(1, 'Pick at least one goal.').max(3),
    furtherStudy: z.boolean(),
    relocate: z.boolean(),
  })
  .refine((a) => !(a.weakSubjects ?? []).some((s) => a.strongSubjects.includes(s)), {
    message: 'A subject cannot be both your strongest and your hardest.',
    path: ['weakSubjects'],
  });

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(600),
      })
    )
    .max(40),
  profile: z.any().optional(),
});

// Limits chat messages per signed-in student, to protect the Gemini quota.
const chatLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 80,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have sent many messages. Please try again in a little while.' },
});

const toResult = (doc) => ({
  id: String(doc._id),
  source: 'interview',
  generatedAt: doc.createdAt,
  answers: doc.answers,
  recommendations: doc.recommendations,
});

const assertCareer = (careerId) => {
  if (!CAREER_IDS.has(careerId)) throw new ApiError(404, 'Career not found.');
};

const router = Router();

// Latest result, or { result: null } when the student has not done an interview yet.
router.get(
  '/recommendations/latest',
  asyncHandler(async (req, res) => {
    const doc = await CareerInterview.findOne({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ result: doc ? toResult(doc) : null });
  })
);

// Run the interview: validate answers, score the careers, store and return the result.
router.post(
  '/interview',
  validate(interviewSchema),
  asyncHandler(async (req, res) => {
    const recommendations = buildRecommendations(req.body);

    // Optional personal notes from Gemini. If it is off or fails, the result is still complete.
    if (isAiEnabled()) {
      try {
        const notes = await explainRecommendations(normaliseAnswers(req.body), recommendations);
        for (const r of recommendations) if (notes[r.careerId]) r.summary = notes[r.careerId];
      } catch (err) {
        console.error('Could not add AI notes:', err.message);
      }
    }

    const doc = await CareerInterview.create({ user: req.user._id, answers: req.body, recommendations });

    // Keep only the most recent interviews.
    const stale = await CareerInterview.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .skip(HISTORY_LIMIT)
      .select('_id')
      .lean();
    if (stale.length) await CareerInterview.deleteMany({ _id: { $in: stale.map((s) => s._id) } });

    res.status(201).json({ result: toResult(doc) });
  })
);

// Is the AI chat available? The frontend uses the scripted questions when it is not.
router.get('/chat/status', (req, res) => {
  res.json({ ai: isAiEnabled() });
});

// One turn of the Humraahi chat. The browser keeps the conversation and sends it back each time.
router.post(
  '/chat',
  chatLimiter,
  validate(chatSchema),
  asyncHandler(async (req, res) => {
    if (!isAiEnabled()) throw new ApiError(503, 'The AI assistant is not set up on this server.');
    const { messages, profile } = req.body;
    res.json(await chatTurn(messages, profile ?? {}));
  })
);

router.get(
  '/history',
  asyncHandler(async (req, res) => {
    const docs = await CareerInterview.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(HISTORY_LIMIT)
      .lean();
    const items = docs.map((d) => {
      const top = d.recommendations?.[0];
      return {
        id: String(d._id),
        createdAt: d.createdAt,
        top: top ? { careerId: top.careerId, title: top.title, score: top.score } : null,
      };
    });
    res.json({ items });
  })
);

router.get(
  '/history/:id',
  asyncHandler(async (req, res) => {
    const doc = await CareerInterview.findOne({ _id: req.params.id, user: req.user._id }).lean();
    if (!doc) throw new ApiError(404, 'Interview not found.');
    res.json({ result: toResult(doc) });
  })
);

// Saved careers
router.get(
  '/saved',
  asyncHandler(async (req, res) => {
    const docs = await SavedCareer.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ items: docs.map((d) => d.careerId) });
  })
);

router.put(
  '/saved/:careerId',
  asyncHandler(async (req, res) => {
    const { careerId } = req.params;
    assertCareer(careerId);
    await SavedCareer.updateOne(
      { user: req.user._id, careerId },
      { $setOnInsert: { user: req.user._id, careerId } },
      { upsert: true }
    );
    res.json({ saved: true });
  })
);

router.delete(
  '/saved/:careerId',
  asyncHandler(async (req, res) => {
    const { careerId } = req.params;
    assertCareer(careerId);
    await SavedCareer.deleteOne({ user: req.user._id, careerId });
    res.json({ saved: false });
  })
);

export default router;