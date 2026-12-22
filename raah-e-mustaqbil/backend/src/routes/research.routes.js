import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { SavedIdea } from '../models/SavedIdea.js';
import { ThesisProject } from '../models/ThesisProject.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { INTEREST_KEYS, INTEREST_LABELS } from '../utils/careerCatalog.js';
import { CHAPTERS, LEVELS, MAX_IDEAS, SKILLS, generateIdeas } from '../utils/researchIdeas.js';
import { isAiEnabled } from '../utils/llm.js';

const MAX_SAVED = 100;
const MAX_PROJECTS = 30;

const generateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 15,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have asked for many idea lists. Please try again later.' },
});

const ideasSchema = z.object({
  level: z.enum(Object.keys(LEVELS)),
  interests: z.array(z.enum(INTEREST_KEYS)).min(1, 'Pick at least one interest.').max(5),
  about: z.string().trim().max(400).default(''),
  skill: z.enum(SKILLS),
  count: z.number().int().min(1).max(MAX_IDEAS).default(4),
});

const savedSchema = z.object({
  idea: z
    .object({
      id: z.string().min(1).max(60),
      scope: z.enum(['fyp', 'thesis']),
      title: z.string().min(6).max(120),
      summary: z.string().max(400),
    })
    .passthrough(),
});

const projectSchema = z.object({
  title: z.string().trim().min(3, 'Give the project a title.').max(160),
  level: z.enum(Object.keys(LEVELS)),
});

const projectPatchSchema = z.object({
  title: z.string().trim().min(3).max(160).optional(),
  notes: z.string().max(1000).optional(),
  chapters: z
    .array(z.object({ name: z.string().trim().min(1).max(80), status: z.enum(['todo', 'doing', 'done']) }))
    .max(12)
    .optional(),
});

const scopeOf = (level) => LEVELS[level].scope;
const isId = (v) => mongoose.isValidObjectId(v) && String(new mongoose.Types.ObjectId(v)) === v;

const router = Router();

router.get('/options', (req, res) => {
  res.json({
    ai: isAiEnabled(),
    levels: Object.entries(LEVELS).map(([id, c]) => ({ id, label: c.label })),
    skills: SKILLS,
    interests: INTEREST_KEYS.map((id) => ({ id, label: INTEREST_LABELS[id] })),
    maxIdeas: MAX_IDEAS,
  });
});

router.post(
  '/ideas',
  generateLimiter,
  validate(ideasSchema),
  asyncHandler(async (req, res) => {
    if (!isAiEnabled()) throw new ApiError(503, 'The AI assistant is not set up on this server.');
    const ideas = await generateIdeas(req.body);
    res.json({ ideas, level: req.body.level });
  })
);

/* ── Saved ideas ── */

router.get(
  '/saved',
  asyncHandler(async (req, res) => {
    const docs = await SavedIdea.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ items: docs.map((d) => ({ ...d.idea, savedAt: d.createdAt })) });
  })
);

router.post(
  '/saved',
  validate(savedSchema),
  asyncHandler(async (req, res) => {
    const user = req.user._id;
    const { idea } = req.body;

    if (await SavedIdea.exists({ user, 'idea.id': idea.id })) return res.json({ saved: true });
    if ((await SavedIdea.countDocuments({ user })) >= MAX_SAVED) {
      throw new ApiError(409, 'You have reached the limit of saved ideas. Remove some first.');
    }
    await SavedIdea.create({ user, idea });
    res.status(201).json({ saved: true });
  })
);

router.delete(
  '/saved/:id',
  asyncHandler(async (req, res) => {
    await SavedIdea.deleteOne({ user: req.user._id, 'idea.id': req.params.id });
    res.json({ removed: true });
  })
);

/* ── Thesis / FYP tracker ── */

const projectView = (p) => ({
  id: String(p._id),
  title: p.title,
  scope: p.scope,
  chapters: p.chapters,
  notes: p.notes,
  updatedAt: p.updatedAt,
});

router.get(
  '/projects',
  asyncHandler(async (req, res) => {
    const docs = await ThesisProject.find({ user: req.user._id }).sort({ updatedAt: -1 }).lean();
    res.json({ items: docs.map(projectView) });
  })
);

router.post(
  '/projects',
  validate(projectSchema),
  asyncHandler(async (req, res) => {
    if ((await ThesisProject.countDocuments({ user: req.user._id })) >= MAX_PROJECTS) {
      throw new ApiError(409, 'You have reached the limit of projects. Delete an old one first.');
    }
    const scope = scopeOf(req.body.level);
    const doc = await ThesisProject.create({
      user: req.user._id,
      title: req.body.title,
      scope,
      chapters: CHAPTERS[scope].map((name) => ({ name, status: 'todo' })),
    });
    res.status(201).json({ item: projectView(doc.toObject()) });
  })
);

router.patch(
  '/projects/:id',
  validate(projectPatchSchema),
  asyncHandler(async (req, res) => {
    if (!isId(req.params.id)) throw new ApiError(404, 'Project not found.');
    const updated = await ThesisProject.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true }
    ).lean();
    if (!updated) throw new ApiError(404, 'Project not found.');
    res.json({ item: projectView(updated) });
  })
);

router.delete(
  '/projects/:id',
  asyncHandler(async (req, res) => {
    if (!isId(req.params.id)) throw new ApiError(404, 'Project not found.');
    await ThesisProject.deleteOne({ _id: req.params.id, user: req.user._id });
    res.json({ removed: true });
  })
);

export default router;