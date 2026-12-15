import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { UniversityBookmark } from '../models/UniversityBookmark.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  UNIVERSITY_CATALOG,
  UNIVERSITY_CITIES,
  UNIVERSITY_FIELDS,
  matchUniversities,
} from '../utils/universityCatalog.js';

const matchSchema = z.object({
  matricMarks: z.number().min(0).max(1100),
  interMarks: z.number().min(0).max(1100),
  entryTestPercent: z.number().min(0).max(100),
  field: z.enum(['All fields', ...UNIVERSITY_FIELDS]),
  city: z.enum(['Any city', ...UNIVERSITY_CITIES]),
  sector: z.enum(['Public & private', 'Public', 'Private']),
  maxFeePerSemester: z.number().min(0).max(5000000),
});

const router = Router();

router.get('/options', (req, res) => {
  res.json({
    fields: UNIVERSITY_FIELDS,
    cities: UNIVERSITY_CITIES,
    sectors: ['Public', 'Private'],
  });
});

router.post('/match', validate(matchSchema), (req, res) => {
  res.json({
    criteria: req.body,
    matches: matchUniversities(req.body),
    dataStatus: 'sample',
  });
});

router.get(
  '/saved',
  asyncHandler(async (req, res) => {
    const bookmarks = await UniversityBookmark.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .select('universityId')
      .lean();
    res.json({ items: bookmarks.map((bookmark) => bookmark.universityId) });
  })
);

router.put(
  '/saved/:universityId',
  asyncHandler(async (req, res) => {
    const { universityId } = req.params;
    if (!UNIVERSITY_CATALOG.some((university) => university.id === universityId)) {
      throw new ApiError(404, 'University not found.');
    }

    await UniversityBookmark.updateOne(
      { user: req.user._id, universityId },
      { $setOnInsert: { user: req.user._id, universityId } },
      { upsert: true }
    );
    res.json({ saved: true });
  })
);

router.delete(
  '/saved/:universityId',
  asyncHandler(async (req, res) => {
    const { universityId } = req.params;
    if (!UNIVERSITY_CATALOG.some((university) => university.id === universityId)) {
      throw new ApiError(404, 'University not found.');
    }

    await UniversityBookmark.deleteOne({ user: req.user._id, universityId });
    res.json({ saved: false });
  })
);

export default router;
