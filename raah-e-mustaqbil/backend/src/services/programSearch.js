import { z } from 'zod';
import { cacheKey, getCached, setCached } from './aiCache.js';
import { generateJSON, llmEnabled } from './llm.js';

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const includesText = (text, part) => norm(text).includes(norm(part));

const offersSchema = z.object({
  offers: z
    .array(z.object({ university: z.string().max(160), sourceIndex: z.number().int().min(0) }))
    .max(20),
});

// ---------- Search: Serper (Google results) ----------

/** Returns [{ title, snippet, link }], or null when SERPER_API_KEY is not set. */
async function searchSerper(query) {
  if (!process.env.SERPER_API_KEY) return null;

  const res = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: { 'X-API-KEY': process.env.SERPER_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: query, gl: 'pk', hl: 'en', num: 8 }),
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`Serper responded with HTTP ${res.status}`);

  const body = await res.json();
  return (body.organic || [])
    .map((r) => ({ title: r.title || '', snippet: r.snippet || '', link: r.link || '' }))
    .filter((r) => r.link);
}

// ---------- University directory (Wikidata, free, no key) ----------

const DIRECTORY_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const SPARQL = `SELECT ?uni ?uniLabel ?website WHERE {
  ?uni wdt:P31/wdt:P279* wd:Q3918 ; wdt:P17 wd:Q843 .
  OPTIONAL { ?uni wdt:P856 ?website . }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "en" . }
} LIMIT 300`;

let directory = { at: 0, items: [] };
let directoryLoading = null;

async function fetchDirectory() {
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(SPARQL)}`;
  const res = await fetch(url, {
    headers: {
      Accept: 'application/sparql-results+json',
      'User-Agent': 'raah-e-mustaqbil/1.0 (student guidance app)',
    },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`Wikidata responded with HTTP ${res.status}`);

  const body = await res.json();
  return body.results.bindings
    .map((b) => ({ name: b.uniLabel?.value || '', website: b.website?.value || null }))
    .filter((u) => u.name && !/^Q\d+$/.test(u.name))
    .map((u) => ({ ...u, key: norm(u.name) }));
}

/** Directory list, cached for 7 days. On failure returns the last good list (maybe empty). */
export async function getDirectory() {
  if (directory.items.length && Date.now() - directory.at < DIRECTORY_TTL_MS) return directory.items;

  if (!directoryLoading) {
    directoryLoading = fetchDirectory()
      .then((items) => {
        directory = { at: Date.now(), items };
        return items;
      })
      .catch((err) => {
        console.warn('University directory unavailable:', err.message);
        return directory.items;
      })
      .finally(() => {
        directoryLoading = null;
      });
  }
  return directoryLoading;
}

/** Exact match, or a long-enough partial match. Short names are never matched partially. */
export function matchDirectory(name, items) {
  const k = norm(name);
  if (!k) return null;
  return (
    items.find((u) => u.key === k) ||
    items.find((u) => Math.min(k.length, u.key.length) >= 12 && (u.key.includes(k) || k.includes(u.key))) ||
    null
  );
}

// ---------- Extraction (Gemini reads the snippets) ----------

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

// ---------- Verification ----------

/** The name and the program keyword must both appear in the cited snippet. */
function isVerified(offer, sources, keyword) {
  const src = sources[offer.sourceIndex];
  if (!src || !src.link) return false;
  const text = `${src.title} ${src.snippet}`;
  return includesText(text, offer.university) && includesText(text, keyword);
}

// ---------- Main ----------

/**
 * Finds universities that offer a program.
 * status: 'unavailable' when SERPER_API_KEY is not set.
 * directoryChecked: true when the Wikidata list was available for verification.
 */
export async function findProgramOffers(keyword) {
  const key = cacheKey('program', keyword);
  const cached = getCached(key);
  if (cached) return cached;

  const sources = await searchSerper(`${keyword} admission Pakistan universities`);
  if (!sources) {
    return { status: 'unavailable', message: 'Live search is not configured.', keyword, offers: [], sources: [] };
  }

  const dir = await getDirectory();
  const directoryChecked = dir.length > 0;
  const offers = [];

  if (llmEnabled() && sources.length) {
    try {
      const extracted = await extractOffers(keyword, sources);
      const seen = new Set();

      for (const o of extracted) {
        if (!isVerified(o, sources, keyword)) continue;

        const entry = directoryChecked ? matchDirectory(o.university, dir) : null;
        if (directoryChecked && !entry) continue; // not a known university

        const name = entry ? entry.name : o.university;
        const k = norm(name);
        if (seen.has(k)) continue;
        seen.add(k);

        const src = sources[o.sourceIndex];
        offers.push({
          university: name,
          program: keyword,
          url: src.link,
          website: entry?.website || null,
          snippet: src.snippet,
          directoryVerified: Boolean(entry),
        });
      }
    } catch (err) {
      console.warn('Program offers extraction skipped:', err.message);
    }
  }

  const result = {
    status: 'ok',
    keyword,
    checkedAt: new Date().toISOString(),
    directoryChecked,
    offers,
    sources: sources.map(({ title, link }) => ({ title, link })),
  };

  setCached(key, result);
  return result;
}