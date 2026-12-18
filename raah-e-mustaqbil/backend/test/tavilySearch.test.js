import assert from 'node:assert/strict';
import test from 'node:test';
import { env } from '../src/config/env.js';
import { ApiError } from '../src/utils/ApiError.js';
import { searchTavily } from '../src/utils/tavilySearch.js';

test('Tavily search restricts domains and requests live sources on refresh', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = env.TAVILY_API_KEY;
  env.TAVILY_API_KEY = 'test-tavily-key';
  globalThis.fetch = async (url, options) => {
    assert.equal(url, 'https://api.tavily.com/search');
    const body = JSON.parse(options.body);
    assert.equal(body.api_key, 'test-tavily-key');
    assert.deepEqual(body.include_domains, ['nu.edu.pk']);
    assert.equal(body.include_domains_mode, 'restrict');
    assert.equal(body.max_age_hours, 0);
    return new Response(JSON.stringify({
      results: [{
        title: 'BS Data Science',
        url: 'https://www.nu.edu.pk/programs',
        content: 'Official program page.',
        raw_content: null,
      }],
    }), { status: 200 });
  };

  try {
    const results = await searchTavily({
      query: 'BS Data Science FAST Lahore',
      domains: ['nu.edu.pk'],
      forceRefresh: true,
    });
    assert.equal(results[0].title, 'BS Data Science');
  } finally {
    globalThis.fetch = originalFetch;
    env.TAVILY_API_KEY = originalKey;
  }
});

test('Tavily quota errors are reported explicitly', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = env.TAVILY_API_KEY;
  env.TAVILY_API_KEY = 'test-tavily-key';
  globalThis.fetch = async () => new Response('quota exceeded', { status: 429 });

  try {
    await assert.rejects(
      searchTavily({ query: 'programs', domains: ['nu.edu.pk'] }),
      (error) => error instanceof ApiError && error.status === 429 && error.message.includes('credits')
    );
  } finally {
    globalThis.fetch = originalFetch;
    env.TAVILY_API_KEY = originalKey;
  }
});

test('Tavily search fails clearly when its key is missing', async () => {
  const originalKey = env.TAVILY_API_KEY;
  env.TAVILY_API_KEY = '';
  try {
    await assert.rejects(
      searchTavily({ query: 'programs', domains: ['nu.edu.pk'] }),
      (error) => error instanceof ApiError && error.status === 503 && error.message.includes('TAVILY_API_KEY')
    );
  } finally {
    env.TAVILY_API_KEY = originalKey;
  }
});
