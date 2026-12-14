import { ApiError } from './ApiError.js';

/**
 * Minimal Gemini client (plain fetch, no extra packages).
 * Reads GEMINI_API_KEY and GEMINI_MODEL from the environment each time, so the app still starts without a key.
 * Check the current model names in Google AI Studio; Google retires models regularly.
 */
const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
const RETRYABLE_STATUSES = new Set([408, 500, 502, 503, 504]);
const MAX_ATTEMPTS = 2;

export const isAiEnabled = () => Boolean(process.env.GEMINI_API_KEY?.trim());

function extractJson(text) {
  const cleaned = String(text ?? '')
    .trim()
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/, '')
    .trim();
  return JSON.parse(cleaned);
}

/**
 * Sends one request and returns the parsed JSON object the model produced.
 * @param {{ system: string, contents: {role:'user'|'model', parts:{text:string}[]}[], temperature?: number, timeoutMs?: number }} opts
 */
export async function generateJson({
  system,
  contents,
  temperature = 0.3,
  timeoutMs = Number(process.env.LLM_TIMEOUT_MS) || 15000,
}) {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new ApiError(503, 'The AI assistant is not set up on this server.');

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  let res;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents,
          generationConfig: { temperature, responseMimeType: 'application/json', maxOutputTokens: 2000 },
        }),
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (err) {
      if (attempt < MAX_ATTEMPTS) {
        await new Promise((resolve) => setTimeout(resolve, 300));
        continue;
      }
      console.error('Gemini request failed:', err?.name, err?.message);
      throw new ApiError(502, 'The AI assistant could not be reached. Please try again.');
    }

    if (res.ok) break;

    // Log Google's raw error only on the final attempt; never send it (or the key) to the browser.
    const detail = await res.text().catch(() => '');
    if (attempt < MAX_ATTEMPTS && RETRYABLE_STATUSES.has(res.status)) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      continue;
    }
    console.error(`Gemini error ${res.status} (model ${model}):`, detail.slice(0, 400));
    throw new ApiError(502, 'The AI assistant is unavailable right now.');
  }

  const data = await res.json().catch(() => null);
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
  try {
    return extractJson(text);
  } catch {
    console.error('Gemini returned text that is not valid JSON:', text.slice(0, 200));
    throw new ApiError(502, 'The AI assistant gave an unreadable answer. Please try again.');
  }
}