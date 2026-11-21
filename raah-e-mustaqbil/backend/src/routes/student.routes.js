import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const list = z.array(z.string().trim().min(1).max(80)).max(30);

const skillLevel = z.object({
  name: z.string().trim().min(1).max(120),
  level: z.number().min(0).max(100),
});

// Every field is optional so the profile can be filled in step by step (onboarding, then the profile page).
// Unknown keys are dropped by zod, so the client cannot write fields we did not define.
const profileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  educationLevel: z.string().trim().max(60).optional(),
  currentStudy: z.string().trim().max(120).optional(),
  semester: z.number().int().min(1).max(12).optional(),
  cgpa: z.union([z.number(), z.string().max(10)]).optional(),
  aggregate: z.number().min(0).max(100).optional(),
  matricMarks: z.number().min(0).max(1100).optional(),
  interMarks: z.number().min(0).max(1100).optional(),
  city: z.string().trim().max(60).optional(),
  preferredCities: list.optional(),
  subjects: list.optional(),
  interests: list.optional(),
  careerGoals: list.optional(),
  skills: list.optional(),
  strengths: list.optional(),
  skillLevels: z.array(skillLevel).max(60).optional(),
  budget: z.enum(['low', 'mid', 'high']).optional(),
  entryTest: z.string().trim().max(60).optional(),
});

/** Flat shape the frontend already uses: { name, email, ...profileFields }. */
function toFrontendProfile(user, profile) {
  const { _id, user: _ref, createdAt, updatedAt, __v, ...fields } = profile.toObject();
  return { ...fields, name: user.name, email: user.email, role: user.role };
}

router.get(
  '/profile',
  asyncHandler(async (req, res) => {
    // upsert so older accounts without a profile document still work
    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      { $setOnInsert: { user: req.user._id } },
      { new: true, upsert: true }
    );
    res.json(toFrontendProfile(req.user, profile));
  })
);

router.put(
  '/profile',
  validate(profileSchema),
  asyncHandler(async (req, res) => {
    const { name, ...fields } = req.body;

    if (name) {
      req.user.name = name;
      await req.user.save();
    }

    const profile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: fields, $setOnInsert: { user: req.user._id } },
      { new: true, upsert: true, runValidators: true }
    );

    res.json(toFrontendProfile(req.user, profile));
  })
);

export default router;