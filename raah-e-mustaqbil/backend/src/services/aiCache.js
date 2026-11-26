import { createHash } from 'node:crypto';

const CACHE_TTL_MS = 60 * 60 * 1000;
const MAX_CACHE_ENTRIES = 500;
const cache = new Map();

export function cacheKey(namespace, value) {
  return createHash('sha256')
    .update(`${namespace}\0${value}`)
    .digest('hex');
}

export function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;

  if (entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return null;
  }

  return entry.value;
}

export function setCached(key, value) {
  const now = Date.now();

  for (const [cacheKey, entry] of cache) {
    if (entry.expiresAt <= now) cache.delete(cacheKey);
  }

  cache.delete(key);
  while (cache.size >= MAX_CACHE_ENTRIES) {
    cache.delete(cache.keys().next().value);
  }

  cache.set(key, { value, expiresAt: now + CACHE_TTL_MS });
}
