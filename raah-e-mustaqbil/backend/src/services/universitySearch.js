import { createHash } from 'node:crypto';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { cacheKey, getCached, setCached } from './aiCache.js';

const SERPAPI_ENDPOINT = 'https://serpapi.com/search.json';
const SEARCH_TIMEOUT_MS = 10000;
const MAX_RESULTS = 8;

export function buildUniversitySearchQuery({ field, city }) {
  const location = city ? `${city} Pakistan` : 'Pakistan';
  return `(${field}) undergraduate admissions ${location} (site:edu.pk OR site:ac.pk OR site:edu)`;
}

function getDomain(link) {
  try {
    return new URL(link).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

function isOfficialEducationDomain(domain) {
  return domain.endsWith('.edu.pk') || domain.endsWith('.ac.pk') || domain.endsWith('.edu');
}

function getInstitutionDomain(domain) {
  const parts = domain.split('.');
  if (domain.endsWith('.edu.pk') || domain.endsWith('.ac.pk')) {
    return parts.slice(-3).join('.');
  }
  if (domain.endsWith('.edu')) return parts.slice(-2).join('.');
  return domain;
}

export function normalizeUniversitySearchResults(searchResults, retrievedAt = new Date().toISOString()) {
  const pages = Array.isArray(searchResults?.organic_results) ? searchResults.organic_results : [];
  const seenDomains = new Set();
  const normalized = [];

  for (const page of pages) {
    if (typeof page?.title !== 'string' || typeof page?.link !== 'string') continue;

    const domain = getDomain(page.link);
    if (!domain || !isOfficialEducationDomain(domain)) continue;

    const institutionDomain = getInstitutionDomain(domain);
    if (seenDomains.has(institutionDomain)) continue;

    seenDomains.add(institutionDomain);
    normalized.push({
      id: createHash('sha256').update(page.link).digest('hex'),
      title: page.title.trim(),
      url: page.link,
      snippet: typeof page.snippet === 'string' ? page.snippet.trim() : '',
      sourceDomain: domain,
      retrievedAt,
    });

    if (normalized.length >= MAX_RESULTS) break;
  }

  return normalized;
}

export async function searchUniversityPages(preferences) {
  if (!env.SERPAPI_API_KEY) {
    throw new ApiError(503, 'University search is not configured. Set SERPAPI_API_KEY in backend/.env.');
  }

  const query = buildUniversitySearchQuery(preferences);
  const key = cacheKey('university-search', query);
  const cached = getCached(key);
  if (cached) return cached;

  const url = new URL(SERPAPI_ENDPOINT);
  url.searchParams.set('engine', 'google');
  url.searchParams.set('q', query);
  url.searchParams.set('gl', 'pk');
  url.searchParams.set('hl', 'en');
  url.searchParams.set('num', '20');
  url.searchParams.set('api_key', env.SERPAPI_API_KEY);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SEARCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new ApiError(502, 'University search provider returned an error.');
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new ApiError(502, 'University search provider returned an unreadable response.');
    }

    if (payload.error) {
      throw new ApiError(502, 'University search provider could not complete the search.');
    }

    const results = normalizeUniversitySearchResults(payload);
    if (results.length) setCached(key, results);
    return results;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === 'AbortError') {
      throw new ApiError(504, 'University search timed out. Please try again.');
    }
    throw new ApiError(502, 'Could not reach the university search provider.');
  } finally {
    clearTimeout(timer);
  }
}
