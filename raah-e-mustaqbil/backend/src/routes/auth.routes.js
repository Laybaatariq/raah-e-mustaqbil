import bcrypt from 'bcryptjs';
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { env } from '../config/env.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { User } from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { hashToken, signAccess, signRefresh, verifyRefresh } from '../utils/tokens.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_SESSIONS = 5; // refresh tokens kept per user (one per device/browser)

// Compared against when the email does not exist, so login time does not reveal which emails are registered.
const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', env.BCRYPT_ROUNDS);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: env.AUTH_RATE_LIMIT,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts. Please try again in a few minutes.' },
});

const email = z.string().trim().toLowerCase().email('Enter a valid email address.').max(120);

const registerSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(80),
  email,
  // 72 is bcrypt's input limit. Min 6 matches the frontend's current check.
  password: z.string().min(6, 'Password must be at least 6 characters.').max(72),
});

const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Password is required.').max(72),
});

const refreshSchema = z.object({ refreshToken: z.string().min(10, 'Refresh token is required.') });
const logoutSchema = z.object({ refreshToken: z.string().optional() });

async function issueTokens(user) {
  const accessToken = signAccess(user);
  const refreshToken = signRefresh(user);
  const expiresAt = new Date(Date.now() + env.REFRESH_TTL_DAYS * DAY_MS);

  // Two updates: Mongo cannot $pull and $push the same field in one operation.
  await User.updateOne({ _id: user._id }, { $pull: { refreshTokens: { expiresAt: { $lt: new Date() } } } });
  await User.updateOne(
    { _id: user._id },
    { $push: { refreshTokens: { $each: [{ hash: hashToken(refreshToken), expiresAt }], $slice: -MAX_SESSIONS } } }
  );

  return { accessToken, refreshToken };
}

const registerHandler = asyncHandler(async (req, res) => {
  const { name, email: addr, password } = req.body;

  if (await User.exists({ email: addr })) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  const passwordHash = await bcrypt.hash(password, env.BCRYPT_ROUNDS);
  // Role is never taken from the request: public sign-up always creates a student.
  const user = await User.create({ name, email: addr, passwordHash, role: 'student' });
  await StudentProfile.create({ user: user._id });

  res.status(201).json({ message: 'Student account created.', user: user.toPublic() });
});

/** Exported so index.js can also mount it at POST /api/student/register (the path the frontend uses today). */
export const registerRoute = [authLimiter, validate(registerSchema), registerHandler];

const router = Router();

router.post('/register', ...registerRoute);

router.post(
  '/login',
  authLimiter,
  validate(loginSchema),
  asyncHandler(async (req, res) => {
    const { email: addr, password } = req.body;

    const user = await User.findOne({ email: addr }).select('+passwordHash');
    const ok = await bcrypt.compare(password, user ? user.passwordHash : DUMMY_HASH);
    if (!user || !ok) throw new ApiError(401, 'Invalid email or password.');

    const tokens = await issueTokens(user);
    res.json({ ...tokens, role: user.role, user: user.toPublic() });
  })
);

// The frontend's axios interceptor calls this on a 401 and expects { accessToken }.
router.post(
  '/refresh',
  validate(refreshSchema),
  asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;

    let payload;
    try {
      payload = verifyRefresh(refreshToken);
    } catch {
      throw new ApiError(401, 'Your session has expired. Please sign in again.');
    }

    // The token must also still be on file, which is what makes logout real.
    const user = await User.findOne({ _id: payload.sub, 'refreshTokens.hash': hashToken(refreshToken) });
    if (!user) throw new ApiError(401, 'Your session has expired. Please sign in again.');

    res.json({ accessToken: signAccess(user) });
  })
);

router.post(
  '/logout',
  validate(logoutSchema),
  asyncHandler(async (req, res) => {
    const { refreshToken } = req.body;
    if (refreshToken) {
      try {
        const { sub } = verifyRefresh(refreshToken);
        await User.updateOne({ _id: sub }, { $pull: { refreshTokens: { hash: hashToken(refreshToken) } } });
      } catch {
        // Already invalid or expired: nothing to revoke.
      }
    }
    res.json({ message: 'Signed out.' });
  })
);

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user.toPublic() });
});

export default router;