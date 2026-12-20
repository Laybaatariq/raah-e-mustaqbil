import assert from 'node:assert/strict';
import test from 'node:test';
import { searchSources } from '../src/utils/webSearch.js';

test('falls back to Serper when Tavily returns no official page text', async () => {
  const originalFetch = globalThis.fetch;
  const originalEnv = {
    TAVILY_API_KEY: process.env.TAVILY_API_KEY,
    SERPER_API_KEY: process.env.SERPER_API_KEY,
    SEARCH_PROVIDER: process.env.SEARCH_PROVIDER,
  };
  process.env.TAVILY_API_KEY = 'test-tavily-key';
  process.env.SERPER_API_KEY = 'test-serper-key';
  delete process.env.SEARCH_PROVIDER;
  const requestedUrls = [];

  globalThis.fetch = async (url) => {
    requestedUrls.push(String(url));
    if (url === 'https://api.tavily.com/search') {
      return new Response(JSON.stringify({
        results: [{ url: 'https://example.edu/admissions', content: 'Summary only', raw_content: null }],
      }), { status: 200 });
    }
    if (url === 'https://google.serper.dev/search') {
      return new Response(JSON.stringify({
        organic: [{ link: 'https://example.edu/admissions', title: 'Admissions', snippet: 'Admission information.' }],
      }), { status: 200 });
    }
    return new Response('<html><body>Fee per semester is PKR 150000.</body></html>', {
      status: 200,
      headers: { 'content-type': 'text/html' },
    });
  };

  try {
    const sources = await searchSources('example.edu', ['university admissions']);
    assert.ok(requestedUrls.includes('https://api.tavily.com/search'));
    assert.ok(requestedUrls.includes('https://google.serper.dev/search'));
    assert.ok(
      sources.some((source) => source.text.includes('Fee per semester is PKR 150000.')),
      JSON.stringify(sources)
    );
  } finally {
    globalThis.fetch = originalFetch;
    for (const [key, value] of Object.entries(originalEnv)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }
});
