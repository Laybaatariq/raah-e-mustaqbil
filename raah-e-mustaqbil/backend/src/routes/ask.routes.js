import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { UserSelection } from '../models/UserSelection.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ENTRY_TESTS } from '../utils/entryTests.js';
import { UNIVERSITIES } from '../utils/universityCatalog.js';
import { answerQuestion, askConfigured } from '../utils/officialQa.js';

// The server picks the websites, so a student cannot make it search arbitrary domains.
const schema = z.object({
  scope: z.enum(['admissions', 'scholarships', 'tests']),
  question: z.string().trim().min(5, 'Write a longer question.').max(300),
  testKey: z.string().max(20).optional(),
});

const limiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have asked many questions. Please try again later.' },
});

const router = Router();

router.get('/status', (req, res) => {
  res.json({ ai: askConfigured() });
});

router.post(
  '/',
  limiter,
  validate(schema),
  asyncHandler(async (req, res) => {
    const { scope, question, testKey } = req.body;
    let domains = [];
    let context = '';

    if (scope === 'tests') {
      const test = ENTRY_TESTS.find((t) => t.key === testKey);
      if (!test) throw new ApiError(400, 'Choose an entry test first.');
      domains = [test.domain];
      context = 'registration dates test date fee';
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