import { z } from 'zod';
import { env } from '../config/env.js';
import { ApiError } from './ApiError.js';

const tavilyResponseSchema = z.object({
  results: z.array(z.object({
    title: z.string(),
    url: z.string().url(),
    content: z.string().default(''),
    raw_content: z.string().nullable().optional(),
  })).max(30),
});

export async function searchTavily({ query, domains, forceRefresh = false }) {
  if (!env.TAVILY_API_KEY.trim()) {
    throw new ApiError(503, 'Tavily search is not configured. Add TAVILY_API_KEY to the backend .env file.');
  }

  let response;
  try {
    response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: env.TAVILY_API_KEY,
        query,
        search_depth: 'basic',
        topic: 'general',
        max_results: 20,
        include_raw_content: 'markdown',
        include_domains: domains,
        include_domains_mode: 'restrict',
        include_answer: false,
        ...(forceRefresh ? { max_age_hours: 0 } : {}),
      }),
      signal: AbortSignal.timeout(25000),
    });
  } catch (error) {
    console.error('Tavily search request failed:', error?.name, error?.message);
    throw new ApiError(502, 'Official university search could not be reached. Please try again.');
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    if (response.status === 401 || response.status === 403) {
      console.error(`Tavily authentication error ${response.status}:`, detail.slice(0, 300));
      throw new ApiError(502, 'Tavily rejected the configured API key. Check TAVILY_API_KEY in the backend environment.');
    }
    if (response.status === 429) {
      throw new ApiError(429, 'Tavily search credits or rate limit have been reached. Check the Tavily account usage and try again later.');
    }
    console.error(`Tavily search error ${response.status}:`, detail.slice(0, 300));
    throw new ApiError(502, 'Official university search is unavailable right now.');
  }

  const responseBody = await response.json().catch(() => null);
  const parsed = tavilyResponseSchema.safeParse(responseBody);
  if (!parsed.success) {
    console.error('Tavily returned an unexpected search response:', parsed.error.issues);
    throw new ApiError(502, 'Official university search returned unreadable results.');
  }
  return parsed.data.results;
}
