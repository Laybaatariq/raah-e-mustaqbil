import { htmlToText, relevantExcerpt } from './universityExtract.js';

/**
 * Searches a university's OWN website and returns page text.
 *
 *   TAVILY_API_KEY        preferred: returns the page text itself (also for many PDFs)
 *   TAVILY_SEARCH_DEPTH   advanced (default, 2 credits per search) | basic (1 credit)
 *   SERPER_API_KEY        alternative: Google results; pages are then fetched by this server
 *   SEARCH_PROVIDER       tavily | serper (only needed when both keys are set)
 *
 * Only pages on the university's official domain are ever used.
 */
const TAVILY_URL = 'https://api.tavily.com/search';
const SERPER_URL = 'https://google.serper.dev/search';
const MAX_SOURCES = 5;
const MAX_CHARS_PER_SOURCE = 6_000;

const tavilyKey = () => process.env.TAVILY_API_KEY?.trim();
const serperKey = () => process.env.SERPER_API_KEY?.trim();

export function searchProvider() {
  const preferred = (process.env.SEARCH_PROVIDER ?? '').trim().toLowerCase();
  if (preferred === 'serper' && serperKey()) return 'serper';
  if (preferred === 'tavily' && tavilyKey()) return 'tavily';
  if (tavilyKey()) return 'tavily';
  if (serperKey()) return 'serper';
  return null;
}

function searchProviders() {
  const preferred = searchProvider();
  if (!preferred) return [];
  const fallback = preferred === 'tavily' ? 'serper' : 'tavily';
  const fallbackConfigured = fallback === 'tavily' ? tavilyKey() : serperKey();
  return fallbackConfigured ? [preferred, fallback] : [preferred];
}

export const isSearchConfigured = () => searchProvider() !== null;

export const onDomain = (url, domain) => {
  try {
    const u = new URL(url);
    return ['http:', 'https:'].includes(u.protocol) && (u.hostname === domain || u.hostname.endsWith(`.${domain}`));
  } catch {
    return false;
  }
};

/* ── Tavily ── */
async function tavilySearch(query, domain) {
  const depths = ['basic', 'advanced', 'fast', 'ultra-fast'];
  const envDepth = process.env.TAVILY_SEARCH_DEPTH?.trim();
  const depth = depths.includes(envDepth) ? envDepth : 'advanced';
  const res = await fetch(TAVILY_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${tavilyKey()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query,
      search_depth: depth,
      max_results: 5,
      include_domains: [domain],
      include_raw_content: 'text',
      include_answer: false,
    }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Tavily ${res.status}`);
  const data = await res.json();
  // Page text only. Tavily's short "content" field can be a summary, which must not be used as evidence.
  return (Array.isArray(data.results) ? data.results : [])
    .filter((r) => r.url && onDomain(r.url, domain) && typeof r.raw_content === 'string' && r.raw_content.trim())
    .map((r) => ({ url: r.url, text: r.raw_content }));
}

/* ── Serper (+ our own page fetch) ── */
async function serperSearch(query, domain) {
  const res = await fetch(SERPER_URL, {
    method: 'POST',
    headers: { 'X-API-KEY': serperKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ q: `${query} site:${domain}`, gl: 'pk', num: 6 }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Serper ${res.status}`);
  const data = await res.json();
  return (Array.isArray(data.organic) ? data.organic : []).filter((h) => h.link && onDomain(h.link, domain));
}

async function fetchPage(url, domain) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'RaahEMustaqbilBot/1.0 (student guidance app)' },
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok || !onDomain(res.url || url, domain)) return '';
    if (!/text\/html|text\/plain/i.test(res.headers.get('content-type') ?? '')) return ''; // PDFs need Tavily
    return htmlToText(await res.text());
  } catch {
    return '';
  }
}

async function viaSerper(queries, domain) {
  const links = [];
  const snippets = new Map();
  for (const q of queries) {
    let hits = [];
    try {
      hits = await serperSearch(q, domain);
    } catch (err) {
      console.error('Search failed:', err.message);
    }
    for (const h of hits) {
      if (!snippets.has(h.link)) {
        snippets.set(h.link, { url: h.link, text: `${h.title ?? ''}. ${h.snippet ?? ''}` });
      }
      if (!links.includes(h.link)) links.push(h.link);
    }
  }
  const out = [];
  for (const link of links.slice(0, 4)) {
    const text = await fetchPage(link, domain);
    if (text) out.push({ url: link, text });
    else if (snippets.has(link)) out.push(snippets.get(link));
  }
  return out;
}

async function viaTavily(queries, domain) {
  const out = [];
  for (const q of queries) {
    try {
      out.push(...(await tavilySearch(q, domain)));
    } catch (err) {
      console.error('Search failed:', err.message);
    }
  }
  return out;
}

/**
 * Runs the queries on the university's official site and returns [{ url, text }].
 * Long pages are cut down to the parts about fees, merit, deadlines and programmes.
 */
export async function searchSources(domain, queries) {
  for (const provider of searchProviders()) {
    const found = provider === 'tavily'
      ? await viaTavily(queries, domain)
      : await viaSerper(queries, domain);

    // One entry per URL (keep the longest text), most informative pages first
    const byUrl = new Map();
    for (const s of found) {
      const prev = byUrl.get(s.url);
      if (!prev || s.text.length > prev.text.length) byUrl.set(s.url, s);
    }
    const sources = [...byUrl.values()]
      .sort((a, b) => b.text.length - a.text.length)
      .slice(0, MAX_SOURCES)
      .map((s) => ({ url: s.url, text: relevantExcerpt(s.text, MAX_CHARS_PER_SOURCE) }));
    if (sources.length) return sources;
  }
  return [];
}