import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import mongoose from 'mongoose';
import morgan from 'morgan';
import { env } from './config/env.js';
import { requireAuth } from './middleware/auth.js';
import { errorHandler, notFound } from './middleware/error.js';
import authRouter, { registerRoute } from './routes/auth.routes.js';
import recommendationRouter from './routes/recommendation.routes.js';
import universityRouter from './routes/university.routes.js';
import studentRouter from './routes/student.routes.js';

const app = express();

// Needed when deployed behind a proxy (Render, Railway) so rate limits see the real client IP.
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin: env.CLIENT_URL.split(',').map((s) => s.trim()),
    credentials: false, // tokens go in the Authorization header, not cookies
  })
);
app.use(express.json({ limit: '100kb' }));

if (env.NODE_ENV !== 'test') {
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

const DB_STATES = ['disconnected', 'connected', 'connecting', 'disconnecting'];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: DB_STATES[mongoose.connection.readyState] ?? 'unknown' });
});

app.use('/api/auth', authRouter);

// The frontend currently posts sign-ups here, so keep this alias until it is switched to /api/auth/register.
app.post('/api/student/register', ...registerRoute);

app.use('/api/student/recommendations', requireAuth, recommendationRouter);
app.use('/api/student/universities', requireAuth, universityRouter);
app.use('/api/student', requireAuth, studentRouter);

app.use(notFound);
app.use(errorHandler);

export default app;