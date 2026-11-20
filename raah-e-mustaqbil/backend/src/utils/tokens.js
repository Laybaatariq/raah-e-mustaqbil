import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

const ALG = { algorithms: ['HS256'] };

export const signAccess = (user) =>
  jwt.sign({ sub: String(user._id), role: user.role }, env.JWT_ACCESS_SECRET, {
    algorithm: 'HS256',
    expiresIn: env.ACCESS_TTL,
  });

export const signRefresh = (user) =>
  jwt.sign({ sub: String(user._id), jti: crypto.randomUUID() }, env.JWT_REFRESH_SECRET, {
    algorithm: 'HS256',
    expiresIn: `${env.REFRESH_TTL_DAYS}d`,
  });

export const verifyAccess = (token) => jwt.verify(token, env.JWT_ACCESS_SECRET, ALG);
export const verifyRefresh = (token) => jwt.verify(token, env.JWT_REFRESH_SECRET, ALG);

/** Refresh tokens are stored hashed so a database leak does not leak sessions. */
export const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');