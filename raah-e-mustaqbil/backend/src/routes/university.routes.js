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
import { isLiveConfigured, maybeRefreshInBackground, refreshOne, refreshStatus } from '../utils/universityLive.js';
import { summarise } from '../utils/universityOverlay.js';
import { computeEstimate, matchUniversities, toPublic } from '../utils/universityMatch.js';

const criteriaSchema = z
  .object({
    studyLevel: z.enum(['undergraduate', 'postgraduate']).default('undergraduate'),
    matricMarks: z.number().min(0, 'Matric marks cannot be below 0.').max(1100, 'Matric marks are out of 1100.').optional(),
    interMarks: z.number().min(0, 'Inter marks cannot be below 0.').max(1100, 'Inter marks are out of 1100.').optional(),
    cgpa: z.number().min(0, 'CGPA cannot be below 0.').max(4, 'CGPA is out of 4.').optional(),
    testPercent: z.number().min(0, 'Entry test % cannot be below 0.').max(100, 'Entry test % cannot be above 100.'),
    field: z.enum(['any', ...FIELDS.map((f) => f.id)]),
    city: z.enum(['any', ...CITIES]),
    sector: z.enum(['any', ...SECTORS]),
  })
  .superRefine((criteria, ctx) => {
    const addIssue = (path, message) => {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: [path],
        message,
      });
    };

    if (criteria.studyLevel === 'undergraduate') {
      if (criteria.matricMarks == null) addIssue('matricMarks', 'Matric marks are required.');
      if (criteria.interMarks == null) addIssue('interMarks', 'Inter marks are required.');
    }

    if (criteria.studyLevel === 'postgraduate' && criteria.cgpa == null) {
      addIssue('cgpa', 'Bachelor / BS CGPA is required.');
    }
  });

// Tells the page how trustworthy the numbers are, and whether a live update is running.
const dataMeta = (unis, refreshing = false) => ({
  ...summarise(unis),
  thresholds: THRESHOLDS,
  liveConfigured: isLiveConfigured(),
  refreshing,
});

// Limits manual "refresh from website" presses per student (each one uses search and AI quota).
const refreshLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 6,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have refreshed several universities. Please try again in a little while.' },
});

const assertUniversity = (id) => {
  if (!UNIVERSITY_IDS.has(id)) throw new ApiError(404, 'University not found.');
};

const router = Router();

// Choices for the filters
router.get('/options', (req, res) => {
  res.json({ fields: FIELDS, cities: CITIES, sectors: SECTORS });
});

// The student's last search, or { criteria: null }
router.get(
  '/criteria',
  asyncHandler(async (req, res) => {
    const doc = await UniversityCriteria.findOne({ user: req.user._id }).lean();
    const criteria = doc?.criteria
      ? {
          ...doc.criteria,
          city: CITIES.includes(doc.criteria.city) ? doc.criteria.city : 'any',
        }
      : null;

    res.json({ criteria });
  })
);

// Run a search with the student's own marks. The criteria are remembered for next time.
router.post(
  '/match',
  validate(criteriaSchema),
  asyncHandler(async (req, res) => {
    const criteria = req.body;

    // Current catalogue and aggregate formula only contain undergraduate data.
    // Do not return undergraduate results for a postgraduate search.
    if (criteria.studyLevel === 'postgraduate') {
      throw new ApiError(422, 'Postgraduate matching is not available until official postgraduate criteria are added.');
    }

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

// How fresh is the data, and is an update running?
router.get(
  '/status',
  asyncHandler(async (req, res) => {
    res.json(dataMeta(await getUniversities(), refreshStatus().running));
  })
);

// Saved universities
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

// Read the latest values for one university from its official website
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

// One university, with the working of the student's own estimate when they have searched before
router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const unis = await getUniversities();
    const uni = unis.find((x) => x.id === req.params.id);
    if (!uni) throw new ApiError(404, 'University not found.');

    const saved = await UniversityCriteria.findOne({ user: req.user._id }).lean();
    const savedCriteria = saved?.criteria;
    const estimate =
      savedCriteria && (savedCriteria.studyLevel ?? 'undergraduate') === 'undergraduate'
        ? computeEstimate(uni, savedCriteria)
        : null;

    res.json({
      university: toPublic(uni),
      estimate,
      meta: dataMeta(unis, refreshStatus().running),
    });
  })
);

export default router;