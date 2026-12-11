import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import {
  budgetTiers,
  entryTestOptions,
  majorsByField,
  preferredCities,
  universityFields,
} from '../data/mockUniversities.js';
import { validate } from '../middleware/validate.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { University } from '../models/University.js';
import { findProgramOffers } from '../services/programSearch.js';
import { matchUniversities, programKeywords } from '../services/universityMatcher.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

// Live search costs quota, so each student gets a small number per 15 minutes.
const searchLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id || req.ip),
  message: { error: 'Too many searches. Please wait a few minutes and try again.' },
});

// Empty strings from the form are treated as "not chosen".
const blank = (v) => (v === '' || v === null ? undefined : v);

const matchSchema = z.object({
  aggregate: z.preprocess((v) => (blank(v) === undefined ? undefined : Number(v)), z.number().min(0).max(100).optional()),
  field: z.preprocess(blank, z.string().trim().max(80).optional()),
  city: z.preprocess(blank, z.string().trim().max(60).optional()),
  budget: z.preprocess(blank, z.enum(['low', 'mid', 'high']).optional()),
  entryTest: z.preprocess(blank, z.string().trim().max(60).optional()),
  careerId: z.preprocess(blank, z.string().trim().max(60).optional()),
});

const programQuery = z.object({
  career: z.string().trim().min(1, 'Career is required.').max(60),
});

// GET /api/student/universities/options
router.get('/options', (req, res) => {
  res.json({
    fields: universityFields,
    majorsByField,
    cities: preferredCities,
    budgetTiers,
    entryTests: entryTestOptions,
    source: 'live',
  });
});

// POST /api/student/universities/match
router.post(
  '/match',
  validate(matchSchema),
  asyncHandler(async (req, res) => {
    const docs = await University.find().lean();
    if (!docs.length) {
      throw new ApiError(503, 'University data is not loaded yet. Ask the admin to run the seed script.');
    }

    const profile = await StudentProfile.findOne({ user: req.user._id }).lean();

    const prefs = {
      aggregate: req.body.aggregate ?? profile?.aggregate ?? null,
      field: req.body.field || '',
      city: req.body.city || '',
      budget: req.body.budget || '',
      entryTest: req.body.entryTest || '',
      careerId: req.body.careerId || profile?.targetCareerId || null,
    };

    const keywords = prefs.careerId ? programKeywords(prefs.careerId) : [];

    res.json({
      results: matchUniversities(docs, prefs, keywords),
      prefs,
      careerLinked: keywords.length > 0,
      source: 'live',
    });
  })
);

// GET /api/student/universities/programs?career=software-engineer
// Live web search for universities offering the career's degree. Kept separate from the curated list.
router.get(
  '/programs',
  searchLimiter,
  validate(programQuery, 'query'),
  asyncHandler(async (req, res) => {
    const keyword = programKeywords(req.query.career)[0];
    if (!keyword) {
      throw new ApiError(404, 'No degree is defined for this career yet, so programs cannot be searched.');
    }

    const result = await findProgramOffers(keyword);
    res.json({
      ...result,
      careerId: req.query.career,
      disclaimer: 'Verify admission details on the university website before applying.',
    });
  })
);

// GET /api/student/universities/:id
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const u = await University.findOne({ uniId: req.params.id }).lean();
    if (!u) throw new ApiError(404, 'University not found.');

    const { _id, __v, createdAt, updatedAt, uniId, baseMatch, feeAmount, ...rest } = u;
    res.json({ id: uniId, match: baseMatch, ...rest, source: 'live' });
  })
);

export default router;