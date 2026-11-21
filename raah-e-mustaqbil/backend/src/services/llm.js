import { env } from '../config/env.js';

const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models';

export const llmEnabled = () => Boolean(env.GEMINI_API_KEY);

const stripFences = (text) => text.replace(/^\s*```(?:json)?\s*/i, '').replace(/\s*```\s*$/, '');

/**
 * Sends a prompt to Gemini and returns the parsed JSON object.
 * Throws on any problem (network, timeout, bad JSON), so callers can fall back to rules.
 */
export async function generateJSON(prompt) {
  if (!llmEnabled()) throw new Error('LLM is not configured');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), env.LLM_TIMEOUT_MS);

  try {
    const res = await fetch(`${ENDPOINT}/${env.GEMINI_MODEL}:generateContent`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.4,
          maxOutputTokens: 1200,
        },
      }),
      signal: controller.signal,
    });

    if (!res.ok) throw new Error(`Gemini responded with HTTP ${res.status}`);

    const body = await res.json();
    const text = body?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
    if (!text) throw new Error('Empty response from Gemini');

    return JSON.parse(stripFences(text));
  } finally {
    clearTimeout(timer);
  }
}