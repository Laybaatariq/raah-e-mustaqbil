import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { DecisionJournalEntry } from '../models/DecisionJournalEntry.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a valid review date.').nullable();

const entrySchema = z.object({
  title: z.string().trim().min(1).max(140),
  category: z.enum(['Career', 'University', 'Financial', 'Personal']),
  choice: z.string().trim().min(1).max(100),
  alternatives: z.array(z.string().trim().min(1).max(80)).max(8).default([]),
  reasoning: z.string().trim().min(1).max(1200),
  expectedOutcome: z.string().trim().min(1).max(800),
  reviewDate: dateSchema.default(null),
  reviewNotes: z.string().trim().max(800).default(''),
});

const updateSchema = entrySchema.partial().refine(
  (value) => Object.keys(value).length > 0,
  'Provide at least one field to update.'
);

function toPublicEntry(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    category: doc.category,
    choice: doc.choice,
    alternatives: doc.alternatives || [],
    reasoning: doc.reasoning,
    expectedOutcome: doc.expectedOutcome,
    reviewDate: doc.reviewDate ? doc.reviewDate.toISOString().slice(0, 10) : null,
    reviewNotes: doc.reviewNotes || '',
    createdAt: doc.createdAt,
    updatedAt: doc.updatedAt,
  };
}

function toDatabaseValues(values) {
  if (!Object.prototype.hasOwnProperty.call(values, 'reviewDate')) return values;

  return {
    ...values,
    reviewDate: values.reviewDate
      ? new Date(`${values.reviewDate}T00:00:00.000Z`)
      : null,
  };
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const docs = await DecisionJournalEntry.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ items: docs.map(toPublicEntry) });
  })
);

router.post(
  '/',
  validate(entrySchema),
  asyncHandler(async (req, res) => {
    const doc = await DecisionJournalEntry.create({
      ...toDatabaseValues(req.body),
      user: req.user._id,
    });

    res.status(201).json({ item: toPublicEntry(doc) });
  })
);

router.patch(
  '/:id',
  validate(updateSchema),
  asyncHandler(async (req, res) => {
    const doc = await DecisionJournalEntry.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: toDatabaseValues(req.body) },
      { new: true, runValidators: true }
    ).lean();

    if (!doc) throw new ApiError(404, 'Decision not found.');
    res.json({ item: toPublicEntry(doc) });
  })
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const doc = await DecisionJournalEntry.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!doc) throw new ApiError(404, 'Decision not found.');
    res.json({ deleted: true });
  })
);

export default router;