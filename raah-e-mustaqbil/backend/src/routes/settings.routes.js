import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const settingsSchema = z.object({
  theme: z.enum(['light', 'dark', 'system']),
  notifications: z.object({
    emailUpdates: z.boolean(),
    applicationReminders: z.boolean(),
    weeklyDigest: z.boolean(),
  }).strict(),
}).strict();

function toSettings(user) {
  const settings = user.settings?.toObject?.() ?? user.settings ?? {};
  return {
    theme: settings.theme ?? 'light',
    notifications: {
      emailUpdates: settings.notifications?.emailUpdates ?? true,
      applicationReminders: settings.notifications?.applicationReminders ?? true,
      weeklyDigest: settings.notifications?.weeklyDigest ?? false,
    },
  };
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json({ settings: toSettings(req.user) });
  })
);

router.put(
  '/',
  validate(settingsSchema),
  asyncHandler(async (req, res) => {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { settings: req.body } },
      { new: true, runValidators: true }
    );

    if (!user) throw new ApiError(404, 'Account not found.');
    res.json({ settings: toSettings(user) });
  })
);

export default router;
