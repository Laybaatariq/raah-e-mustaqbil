import assert from 'node:assert/strict';
import test from 'node:test';
import { ApiError } from '../src/utils/ApiError.js';
import { generateJson } from '../src/utils/gemini.js';

test('generateJson retries a temporary Gemini 503 and parses the next response', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.GEMINI_API_KEY;
  const originalModel = process.env.GEMINI_MODEL;
  let requests = 0;
  process.env.GEMINI_API_KEY = 'test-key';
  delete process.env.GEMINI_MODEL;
  globalThis.fetch = async (url) => {
    requests += 1;
    assert.match(url, /models\/gemini-3\.5-flash-lite:generateContent$/);
    if (requests === 1) return new Response('temporarily unavailable', { status: 503 });
    return new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: '{"reply":"Hello"}' }] } }],
    }), { status: 200 });
  };

  try {
    const result = await generateJson({ system: 'test', contents: [] });
    assert.deepEqual(result, { reply: 'Hello' });
    assert.equal(requests, 2);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
    if (originalModel === undefined) delete process.env.GEMINI_MODEL;
    else process.env.GEMINI_MODEL = originalModel;
  }
});

test('generateJson does not retry a non-transient Gemini response', async () => {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.GEMINI_API_KEY;
  let requests = 0;
  process.env.GEMINI_API_KEY = 'test-key';
  globalThis.fetch = async () => {
    requests += 1;
    return new Response('invalid request', { status: 400 });
  };

  try {
    await assert.rejects(
      generateJson({ system: 'test', contents: [] }),
      (error) => error instanceof ApiError && error.status === 502
    );
    assert.equal(requests, 1);
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalKey;
  }
});
