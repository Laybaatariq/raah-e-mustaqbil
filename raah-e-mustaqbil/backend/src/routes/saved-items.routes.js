import { Router } from 'express';
import mongoose from 'mongoose';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { SavedCareer } from '../models/SavedCareer.js';
import { SavedResource } from '../models/SavedResource.js';
import { SavedUniversity } from '../models/SavedUniversity.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ITEM_TYPES, careerItem, resourceItem, safeHttpUrl, universityItem } from '../utils/savedItems.js';

/**
 * Saved Items (mounted at /api/saved-items, signed-in students only):
 *   GET    /                    all saved items (careers, universities, resources), newest first. ?type= filters.
 *   POST   /resources           save a web link
 *   DELETE /:type/:id           remove one saved item (type: career | university | resource)
 *
 * Careers and universities are saved from Career Discovery and University Match; this page lists them.
 */
const MAX_RESOURCES = 200;

const resourceSchema = z.object({
  title: z.string().trim().min(1, 'Give the resource a title.').max(160),
  url: z
    .string()
    .trim()
    .max(500)
    .refine((v) => safeHttpUrl(v) !== null, 'Enter a web address that starts with http:// or https://'),
  note: z.string().trim().max(500).optional(),
  source: z.string().trim().max(80).optional(),
});

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { type } = req.query;
    if (type !== undefined && !ITEM_TYPES.includes(type)) throw new ApiError(400, 'Unknown type.');

    const user = req.user._id;
    const want = (t) => !type || type === t;
    const [careers, universities, resources] = await Promise.all([
      want('career') ? SavedCareer.find({ user }).lean() : [],
      want('university') ? SavedUniversity.find({ user }).lean() : [],
      want('resource') ? SavedResource.find({ user }).lean() : [],
    ]);

    const items = [
      ...careers.map(careerItem),
      ...universities.map(universityItem),
      ...resources.map(resourceItem),
    ]
      .filter(Boolean)
      .sort((a, b) => new Date(b.savedAt) - new Date(a.savedAt));

    res.json({ items });
  })
);

router.post(
  '/resources',
  validate(resourceSchema),
  asyncHandler(async (req, res) => {
    const user = req.user._id;
    const url = safeHttpUrl(req.body.url);
    const title = String(req.body.title).trim();
    const note = String(req.body.note ?? '').trim();
    const source = String(req.body.source ?? '').trim();

    // Saving the same link again just returns the one already saved
    const existing = await SavedResource.findOne({ user, url }).lean();
    if (existing) return res.json({ item: resourceItem(existing) });

    if ((await SavedResource.countDocuments({ user })) >= MAX_RESOURCES) {
      throw new ApiError(409, 'You have reached the limit of saved links. Remove some first.');
    }

    const doc = await SavedResource.create({ user, title, url, note, source });
    res.status(201).json({ item: resourceItem(doc.toObject()) });
  })
);

router.delete(
  '/:type/:id',
  asyncHandler(async (req, res) => {
    const { type, id } = req.params;
    const user = req.user._id;

    if (type === 'career') {
      await SavedCareer.deleteOne({ user, careerId: id });
    } else if (type === 'university') {
      await SavedUniversity.deleteOne({ user, universityId: id });
    } else if (type === 'resource') {
      if (!mongoose.isValidObjectId(id)) throw new ApiError(404, 'Saved item not found.');
      await SavedResource.deleteOne({ _id: id, user });
    } else {
      throw new ApiError(400, 'Unknown type.');
    }

    res.json({ removed: true });
  })
);

export default router;