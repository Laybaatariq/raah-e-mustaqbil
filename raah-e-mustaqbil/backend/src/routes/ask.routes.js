import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { UserSelection } from '../models/UserSelection.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ENTRY_TESTS } from '../utils/entryTests.js';
import { buildStudentContext, humraahiChatTurn } from '../utils/humraahiChat.js';
import { isAiEnabled } from '../utils/llm.js';
import { UNIVERSITIES } from '../utils/universityCatalog.js';
import { answerQuestion, askConfigured } from '../utils/officialQa.js';

// The server picks the websites, so a student cannot make it search arbitrary domains.
const schema = z.object({
  scope: z.enum(['admissions', 'scholarships', 'tests']),
  question: z.string().trim().min(5, 'Write a longer question.').max(300),
  testKey: z.string().max(20).optional(),
});

const chatSchema = z.object({
  topic: z.enum([
    'all', 'profile', 'career', 'university', 'admissions', 'scholarships', 'entryTests', 'research', 'decisions', 'savedItems',
  ]).default('all'),
  messages: z.array(
    z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string().trim().min(1).max(1200),
    })
  ).min(1).max(30)
    .refine((messages) => messages.at(-1)?.role === 'user', 'The latest message must be from you.'),
});

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have asked many questions. Please try again later.' },
});

const chatLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have sent many messages. Please try again later.' },
});

const router = Router();

router.get('/status', (req, res) => {
  res.json({ ai: askConfigured() });
});

router.get('/chat/status', (req, res) => {
  res.json({ ai: isAiEnabled(), officialSources: askConfigured() });
});

router.post(
  '/chat',
  chatLimiter,
  validate(chatSchema),
  asyncHandler(async (req, res) => {
    if (!isAiEnabled()) throw new ApiError(503, 'Humraahi is not set up on this server right now.');
    const studentContext = await buildStudentContext(req.user._id);
    res.json(await humraahiChatTurn({ ...req.body, studentContext }));
  })
);

router.post(
  '/',
  limiter,
  validate(schema),
  asyncHandler(async (req, res) => {
    const { scope, question, testKey } = req.body;
    let domains = [];
    let context = '';

    if (scope === 'tests') {
      if (testKey) {
        const test = ENTRY_TESTS.find((t) => t.key === testKey);
        if (!test) throw new ApiError(400, 'Choose a valid entry test.');
        domains = [test.domain];
        context = `${test.name} registration dates test date fee`;
      } else {
        domains = [...new Set(ENTRY_TESTS.map((test) => test.domain))];
        context = 'entry test registration dates test dates and fees across these exams';
      }
    } else {
      const sel = await UserSelection.findOne({ user: req.user._id }).lean();
      const uni = sel && UNIVERSITIES.find((u) => u.id === sel.universityId);
      if (!uni) throw new ApiError(400, 'Choose your university in Admission Tracker first.');
      if (scope === 'scholarships') {
        domains = ['hec.gov.pk', uni.domain];
        context = 'scholarship eligibility deadline documents required';
      } else {
        domains = [uni.domain];
        context = 'admission deadline eligibility documents merit';
      }
    }

    res.json(await answerQuestion({ domains, question, context }));
  })
);

export default router;