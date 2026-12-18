import { UniversityData } from '../models/UniversityData.js';
import { UNIVERSITIES } from './universityCatalog.js';
import { overlay } from './universityOverlay.js';

// The catalogue merged with any live values from the database. Cached for a minute to keep searches fast.
const CACHE_MS = 60_000;
let cache = null;
let cachedAt = 0;

export const invalidateUniversityCache = () => {
  cache = null;
};

export async function getUniversities() {
  if (cache && Date.now() - cachedAt < CACHE_MS) return cache;
  const docs = await UniversityData.find({}).lean();
  const byId = new Map(docs.map((d) => [d.universityId, d]));
  cache = UNIVERSITIES.map((base) => overlay(base, byId.get(base.id)));
  cachedAt = Date.now();
  return cache;
}