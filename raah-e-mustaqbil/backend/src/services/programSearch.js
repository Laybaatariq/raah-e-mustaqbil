import { z } from 'zod';
import { cacheKey, getCached, setCached } from './aiCache.js';
import { generateJSON, llmEnabled } from './llm.js';

const SERP_URL = 'https://serpapi.com/search.json';
const norm = (s) => String(s || '').toLowerCase();

const offersSchema = z.object({
  offers: z
    .array(
      z.object({
        university: z.string().max(160),
        sourceIndex: z.number().int().min(0),
      })
    )
    .max(20),
});

/** Google results through SerpAPI. Returns null when the key is not set. */
async function searchWeb(query) {
  if (!process.env.SERPAPI_KEY) return null;

  const url = new URL(SERP_URL);
  url.search = new URLSearchParams({
    engine: 'google',
    q: query,
    num: '8',
    gl: 'pk',
    hl: 'en',
    api_key: process.env.SERPAPI_KEY,
  }).toString();

  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`SerpAPI responded with HTTP ${res.status}`);

  const body = await res.json();
  return (body.organic_results || [])
    .slice(0, 8)
    .map((r) => ({ title: r.title || '', snippet: r.snippet || '', link: r.link || '' }))
    .filter((r) => r.link);
}

/** Gemini reads the snippets and names universities. It may only use the numbered sources. */
async function extractOffers(keyword, sources) {
  const prompt = `You extract university admission information from search snippets.

Rules:
- Use ONLY the numbered sources below.
- Include a university only if its snippet clearly says it offers "${keyword}".
- Copy the university name exactly as it appears in that snippet.
- Return ONLY JSON: {"offers":[{"university":"...","sourceIndex":0}]}

Sources:
${sources.map((s, i) => `[${i}] ${s.title} | ${s.snippet}`).join('\n')}`;

  const raw = await generateJSON(prompt);
  return offersSchema.parse(raw).offers;
}

/** An offer is kept only if its university name and the program keyword really appear in the cited snippet. */
function isVerified(offer, sources, keyword) {
  const src = sources[offer.sourceIndex];
  if (!src) return false;
  const text = norm(`${src.title} ${src.snippet}`);
  return text.includes(norm(offer.university)) && text.includes(norm(keyword));
}

/**
 * Finds universities that offer a program, from live web results.
 * Status: 'unavailable' (no key), 'ok'. Offers are verified against their snippets.
 */
export async function findProgramOffers(keyword) {
  const key = cacheKey('program', keyword);
  const cached = getCached(key);
  if (cached) return cached;

  const sources = await searchWeb(`${keyword} admission Pakistan universities`);
  if (!sources) {
    return { status: 'unavailable', message: 'Live search is not configured.', keyword, offers: [], sources: [] };
  }

  let offers = [];
  if (llmEnabled() && sources.length) {
    try {
      const extracted = await extractOffers(keyword, sources);
      const seen = new Set();
      offers = extracted
        .filter((o) => isVerified(o, sources, keyword))
        .filter((o) => {
          const k = norm(o.university);
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        })
        .map((o) => ({
          university: o.university,
          program: keyword,
          url: sources[o.sourceIndex].link,
          snippet: sources[o.sourceIndex].snippet,
        }));
    } catch (err) {
      console.warn('Program offers extraction skipped:', err.message);
    }
  }

  const result = {
    status: 'ok',
    keyword,
    checkedAt: new Date().toISOString(),
    offers,
    // Always returned, so the student can open the sources even when no offer was verified.
    sources: sources.map(({ title, link }) => ({ title, link })),
  };

  setCached(key, result);
  return result;
}