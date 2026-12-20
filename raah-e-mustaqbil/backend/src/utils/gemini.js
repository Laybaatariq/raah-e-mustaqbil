import { ApiError } from './ApiError.js';

/**
 * Minimal Gemini client (plain fetch, no extra packages).
 *   GEMINI_API_KEY          your key from Google AI Studio
 *   GEMINI_MODEL            main model, e.g. gemini-3.8-flash
 *   GEMINI_FALLBACK_MODELS  comma-separated models tried if the main one is busy or unavailable
 * Check the current model names in Google AI Studio; Google retires models regularly.
 */
const DEFAULT_MODEL = 'gemini-3.8-flash';
const DEFAULT_FALLBACKS = ['gemini-3.1-flash-lite', 'gemini-3-flash-preview'];
const RETRYABLE = new Set([429, 500, 502, 503, 504]);

export const isAiEnabled = () => Boolean(process.env.GEMINI_API_KEY?.trim());

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// "gemini-3.8-flash" -> true, "gemini-2.5-flash" -> false
const isGemini3Plus = (model) => {
  const m = /^gemini-(\d+)/.exec(model);
  return m ? Number(m[1]) >= 3 : false;
};

function modelList() {
  const primary = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const extra = (process.env.GEMINI_FALLBACK_MODELS ?? DEFAULT_FALLBACKS.join(','))
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean);
  return [...new Set([primary, ...extra])];
}

function extractJson(text) {
  const cleaned = String(text ?? '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  return JSON.parse(cleaned);
}

function buildBody({ system, contents, temperature, model, withThinking }) {
  const generationConfig = { responseMimeType: 'application/json', maxOutputTokens: 2000 };
  if (isGemini3Plus(model)) {
    // Gemini 3 thinks for a long time by default, which makes the chat slow; ask for low thinking.
    if (withThinking) generationConfig.thinkingConfig = { thinkingLevel: 'low' };
  } else {
    generationConfig.temperature = temperature;
  }
  return { systemInstruction: { parts: [{ text: system }] }, contents, generationConfig };
}

async function send(model, body, key, timeoutMs) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return { status: res.status, detail: (await res.text().catch(() => '')).slice(0, 400) };
    const data = await res.json().catch(() => null);
    const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? '';
    return { status: 200, text };
  } catch (err) {
    return { status: 0, detail: `${err?.name}: ${err?.message}` };
  }
}

export async function generateJson({ system, contents, temperature = 0.3, timeoutMs = 20000, totalMs = 40000 }) {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new ApiError(503, 'The AI assistant is not set up on this server.');

  const started = Date.now();
  let sawBusy = false;

  outer: for (const model of modelList()) {
    let withThinking = true;

    for (let attempt = 0; attempt < 2; attempt += 1) {
      if (Date.now() - started > totalMs) break outer;

      const body = buildBody({ system, contents, temperature, model, withThinking });
      const res = await send(model, body, key, timeoutMs);

      if (res.status === 200) {
        try {
          return extractJson(res.text);
        } catch {
          console.error(`Gemini (${model}) returned text that is not valid JSON:`, res.text.slice(0, 200));
          continue;
        }
      }

      console.error(`Gemini ${res.status || 'no response'} (model ${model}, attempt ${attempt + 1}):`, res.detail);

      if (res.status === 401 || res.status === 403) {
        throw new ApiError(502, 'The AI assistant is not available right now.');
      }
      if (res.status === 400 && withThinking && /think/i.test(res.detail ?? '')) {
        withThinking = false;
        attempt -= 1;
        continue;
      }
      if (res.status === 0 || RETRYABLE.has(res.status)) {
        sawBusy = true;
        await sleep(700);
        continue;
      }
      break; // 404, other 400 and the like: next model
    }
  }

  throw new ApiError(
    502,
    sawBusy
      ? 'The AI assistant is very busy right now. Please try again in a moment.'
      : 'The AI assistant is unavailable right now.'
  );
}