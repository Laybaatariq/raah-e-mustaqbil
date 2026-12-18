import { UniversityData } from '../models/UniversityData.js';
import { ApiError } from './ApiError.js';
import { generateJson, isAiEnabled } from './llm.js';
import { EXTRACTION_SYSTEM, validateExtraction } from './universityExtract.js';
import { invalidateUniversityCache } from './universityData.js';
import { isSearchConfigured, searchSources } from './webSearch.js';

/**
 * Live updates: search the university's own website (Tavily or Serper), read the pages, let the AI propose the
 * numbers, keep only what passes validateExtraction(). Needs a search key (TAVILY_API_KEY or SERPER_API_KEY)
 * and an AI provider (see llm.js) in backend/.env.
 *
 * Updates run in the background, one university at a time, with limits so a busy site cannot burn your quota:
 *   UNIVERSITY_REFRESH_DAILY_CAP  max universities updated per day (default 30)
 */
const STALE_MS = 7 * 24 * 60 * 60 * 1000; // refresh data older than a week
const RETRY_AFTER_MS = 6 * 60 * 60 * 1000; // do not retry a failed update for 6 hours
const MANUAL_COOLDOWN_MS = 15 * 60 * 1000; // one manual refresh per university every 15 minutes
const BATCH_SIZE = 3;
const BATCH_GAP_MS = 10 * 60 * 1000;

export const isLiveConfigured = () => isSearchConfigured() && isAiEnabled();

const dailyCap = () => Number(process.env.UNIVERSITY_REFRESH_DAILY_CAP) || 30;

let running = false;
let lastBatchAt = 0;
let usage = { day: '', count: 0 };

function useQuota() {
  const day = new Date().toISOString().slice(0, 10);
  if (usage.day !== day) usage = { day, count: 0 };
  if (usage.count >= dailyCap()) return false;
  usage.count += 1;
  return true;
}

export const refreshStatus = () => ({ running });

/* ── What to look for on the official site ───────────────── */

const queriesFor = (uni) => [
  `${uni.name} merit list closing merit aggregate formula matric inter entry test weightage`,
  `${uni.name} fee structure per semester programs offered`,
  `${uni.name} admission schedule last date to apply entry test date`,
];

/* ── One university ───────────────────────────────────────── */

export async function refreshUniversity(uni) {
  if (!isLiveConfigured()) throw new ApiError(503, 'Live data is not set up on this server.');
  const now = new Date();

  try {
    const sources = await searchSources(uni.domain, queriesFor(uni));
    if (!sources.length) throw new Error('No pages found on the official website');

    const raw = await generateJson({
      system: EXTRACTION_SYSTEM,
      contents: [{ role: 'user', parts: [{ text: JSON.stringify({ university: uni.name, sources }) }] }],
      timeoutMs: 30_000,
      totalMs: 60_000,
    });

    const valid = validateExtraction(raw, sources, now.getTime());
    const updated = Object.keys(valid).filter((k) => k !== 'testName');

    const set = { attemptedAt: now, lastError: updated.length ? '' : 'Nothing could be confirmed from the pages found' };
    for (const [key, value] of Object.entries(valid)) set[key] = value;
    if (updated.length) set.fetchedAt = now;

    await UniversityData.updateOne({ universityId: uni.id }, { $set: set }, { upsert: true });
    invalidateUniversityCache();
    return { updated, sources: [...new Set(sources.map((s) => s.url))] };
  } catch (err) {
    console.error(`Live update failed for ${uni.id}:`, err.message);
    await UniversityData.updateOne(
      { universityId: uni.id },
      { $set: { attemptedAt: now, lastError: String(err.message).slice(0, 200) } },
      { upsert: true }
    ).catch(() => {});
    invalidateUniversityCache();
    return { updated: [], error: 'The update could not be completed.' };
  }
}

/* ── Automatic background updates ─────────────────────────── */

const isStale = (uni) => {
  if (uni.dataStatus === 'verified') return false;
  const recentlyTried = uni.attemptedAt && Date.now() - new Date(uni.attemptedAt).getTime() < RETRY_AFTER_MS;
  if (recentlyTried) return false;
  return !uni.fetchedAt || Date.now() - new Date(uni.fetchedAt).getTime() > STALE_MS;
};

/**
 * Called after a search. Starts a small background update of the stalest universities, if live data is set up
 * and the limits allow it. Never blocks the student. Returns true when an update is running.
 */
export function maybeRefreshInBackground(unis) {
  if (running) return true;
  if (!isLiveConfigured() || Date.now() - lastBatchAt < BATCH_GAP_MS) return false;
  const queue = unis.filter(isStale).slice(0, BATCH_SIZE);
  if (!queue.length) return false;

  lastBatchAt = Date.now();
  running = true;
  (async () => {
    for (const uni of queue) {
      if (!useQuota()) break;
      await refreshUniversity(uni);
    }
  })()
    .catch((err) => console.error('Background university update failed:', err.message))
    .finally(() => {
      running = false;
    });
  return true;
}

/** A student pressed "Refresh from website" on one university. */
export async function refreshOne(uni) {
  if (!isLiveConfigured()) throw new ApiError(503, 'Live data is not set up on this server.');
  if (running) throw new ApiError(409, 'An update is already running. Please try again in a minute.');
  const last = Math.max(uni.attemptedAt ? new Date(uni.attemptedAt).getTime() : 0, uni.fetchedAt ? new Date(uni.fetchedAt).getTime() : 0);
  if (Date.now() - last < MANUAL_COOLDOWN_MS) return { skipped: true, reason: 'This university was checked a few minutes ago.' };
  if (!useQuota()) throw new ApiError(429, 'The daily limit for live updates has been reached. Please try again tomorrow.');

  running = true;
  try {
    return await refreshUniversity(uni);
  } finally {
    running = false;
  }
}