import { ZodError } from 'zod';
import { env } from '../config/env.js';

export const notFound = (req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
};

// The frontend reads err.response.data.error, so every error is { error: string }.
// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  if (err instanceof ZodError) {
    const first = err.issues[0];
    const where = first?.path?.length ? `${first.path.join('.')}: ` : '';
    return res.status(400).json({
      error: `${where}${first?.message || 'Invalid input.'}`,
      details: err.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
    });
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body.' });
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request body is too large.' });
  if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid id.' });
  if (err.code === 11000) return res.status(409).json({ error: 'That value is already in use.' });
  if (err.status && err.status < 500) return res.status(err.status).json({ error: err.message });

  console.error(err);
  res.status(err.status || 500).json({
    error: env.NODE_ENV === 'production' ? 'Something went wrong on our side.' : err.message,
  });
};