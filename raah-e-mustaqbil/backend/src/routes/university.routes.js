import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { SavedUniversity } from '../models/SavedUniversity.js';
import { UniversityCriteria } from '../models/UniversityCriteria.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { CITIES, FIELDS, SECTORS, THRESHOLDS, UNIVERSITY_IDS } from '../utils/universityCatalog.js';
import { getUniversities } from '../utils/universityData.js';
import {
  isLiveConfigured,
  maybeRefreshInBackground,
  refreshOne,
  refreshStatus,
} from '../utils/universityLive.js';
import { summarise } from '../utils/universityOverlay.js';
import { computeEstimate, matchUniversities, toPublic } from '../utils/universityMatch.js';

const criteriaSchema = z.object({
  matricMarks: z.number().min(0, 'Matric marks cannot be below 0.').max(1100, 'Matric marks are out of 1100.'),
  interMarks: z.number().min(0, 'Inter marks cannot be below 0.').max(1100, 'Inter marks are out of 1100.'),
  testPercent: z.number().min(0, 'Entry test % cannot be below 0.').max(100, 'Entry test % cannot be above 100.'),
  field: z.enum(['any', ...FIELDS.map((f) => f.id)]),
  city: z.enum(['any', ...CITIES]),
  sector: z.enum(['any', ...SECTORS]),
  maxFee: z.number().positive('Max fee must be more than 0.').max(5_000_000).nullish(),
});

const refreshLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 6,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have refreshed several universities. Please try again in a little while.' },
});

// Safe accessor: never crashes if a university object is missing its levels
const undergrad = (u) => u?.levels?.undergraduate ?? {};

const dataMeta = (unis, refreshing = false) => ({
  ...summarise(unis.map(undergrad)),
  thresholds: THRESHOLDS,
  liveConfigured: isLiveConfigured(),
  refreshing,
});

const assertUniversity = (id) => {
  if (!UNIVERSITY_IDS.has(id)) throw new ApiError(404, 'University not found.');
};

const router = Router();

router.get('/options', (req, res) => {
  res.json({ fields: FIELDS, cities: CITIES, sectors: SECTORS });
});

router.get(
  '/criteria',
  asyncHandler(async (req, res) => {
    const doc = await UniversityCriteria.findOne({ user: req.user._id }).lean();
    res.json({ criteria: doc?.criteria ?? null });
  })
);

router.post(
  '/match',
  validate(criteriaSchema),
  asyncHandler(async (req, res) => {
    const criteria = req.body;
    await UniversityCriteria.findOneAndUpdate(
      { user: req.user._id },
      { criteria },
      { upsert: true, setDefaultsOnInsert: true }
    );
    const unis = await getUniversities();
    const results = matchUniversities(criteria, unis);
    const refreshing = maybeRefreshInBackground(unis);
    res.json({ criteria, total: results.length, results, meta: dataMeta(unis, refreshing) });
  })
);

router.get(
  '/match/latest',
  asyncHandler(async (req, res) => {
    const saved = await UniversityCriteria.findOne({ user: req.user._id }).lean();
    if (!saved?.criteria) return res.json({ match: null });

    const unis = await getUniversities();
    const results = matchUniversities(saved.criteria, unis);
    res.json({
      match: {
        criteria: saved.criteria,
        total: results.length,
        results,
        meta: dataMeta(unis, refreshStatus().running),
      },
    });
  })
);

router.get(
  '/status',
  asyncHandler(async (req, res) => {
    res.json(dataMeta(await getUniversities(), refreshStatus().running));
  })
);

/* ── Saved universities ── */

router.get(
  '/saved',
  asyncHandler(async (req, res) => {
    const docs = await SavedUniversity.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ items: docs.map((d) => d.universityId) });
  })
);

router.put(
  '/saved/:id',
  asyncHandler(async (req, res) => {
    assertUniversity(req.params.id);
    await SavedUniversity.updateOne(
      { user: req.user._id, universityId: req.params.id },
      { $setOnInsert: { user: req.user._id, universityId: req.params.id } },
      { upsert: true }
    );
    res.json({ saved: true });
  })
);

router.delete(
  '/saved/:id',
  asyncHandler(async (req, res) => {
    assertUniversity(req.params.id);
    await SavedUniversity.deleteOne({ user: req.user._id, universityId: req.params.id });
    res.json({ saved: false });
  })
);

/* ── One university ── */

router.post(
  '/:id/refresh',
  refreshLimiter,
  asyncHandler(async (req, res) => {
    assertUniversity(req.params.id);
    const unis = await getUniversities();
    const uni = unis.find((x) => x.id === req.params.id);
    const outcome = await refreshOne(uni);
    const fresh = (await getUniversities()).find((x) => x.id === req.params.id);
    res.json({ university: toPublic(fresh), ...outcome });
  })
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const unis = await getUniversities();
    const uni = unis.find((x) => x.id === req.params.id);
    if (!uni) throw new ApiError(404, 'University not found.');

    const saved = await UniversityCriteria.findOne({ user: req.user._id }).lean();
    res.json({
      university: toPublic(uni),
      estimate: saved?.criteria ? computeEstimate(uni, saved.criteria) : null,
      meta: dataMeta(unis, refreshStatus().running),
    });
  })
);

export default router;