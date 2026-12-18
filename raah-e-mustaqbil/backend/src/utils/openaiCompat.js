import { ApiError } from './ApiError.js';

/**
 * AI client for any provider that speaks the OpenAI "chat completions" format:
 * Groq, OpenRouter, Mistral, DeepSeek, Together, OpenAI and others.
 *
 *   LLM_PROVIDER=openai
 *   LLM_BASE_URL=https://api.groq.com/openai/v1     (the provider's base URL)
 *   LLM_API_KEY=...                                  (your key; server only)
 *   LLM_MODEL=...                                    (copy the exact name from the provider's model list)
 *   LLM_FALLBACK_MODELS=model-b,model-c              (optional; tried if the main model is busy)
 */
const RETRYABLE = new Set([429, 500, 502, 503, 504]);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const env = () => ({
  key: process.env.LLM_API_KEY?.trim(),
  base: process.env.LLM_BASE_URL?.trim().replace(/\/+$/, ''),
  model: process.env.LLM_MODEL?.trim(),
});

export const isEnabled = () => {
  const { key, base, model } = env();
  return Boolean(key && base && model);
};

const modelList = () => {
  const extra = (process.env.LLM_FALLBACK_MODELS ?? '').split(',').map((m) => m.trim()).filter(Boolean);
  return [...new Set([env().model, ...extra])];
};

function extractJson(text) {
  const cleaned = String(text ?? '').trim().replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  return JSON.parse(cleaned);
}

// Same conversation shape the rest of the app uses (Gemini style) -> OpenAI messages
function toMessages(system, contents) {
  return [
    { role: 'system', content: system },
    ...contents.map((c) => ({
      role: c.role === 'model' ? 'assistant' : 'user',
      content: c.parts.map((p) => p.text ?? '').join(''),
    })),
  ];
}

async function send(base, key, body, timeoutMs) {
  try {
    const res = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (!res.ok) return { status: res.status, detail: (await res.text().catch(() => '')).slice(0, 400) };
    const data = await res.json().catch(() => null);
    return { status: 200, text: data?.choices?.[0]?.message?.content ?? '' };
  } catch (err) {
    return { status: 0, detail: `${err?.name}: ${err?.message}` };
  }
}

export async function generateJson({ system, contents, temperature = 0.3, timeoutMs = 20000, totalMs = 40000 }) {
  const { key, base } = env();
  if (!isEnabled()) throw new ApiError(503, 'The AI assistant is not set up on this server.');

  const started = Date.now();
  let sawBusy = false;

  outer: for (const model of modelList()) {
    // Some models reject these options; we drop them and try again once.
    const use = { responseFormat: true, temperature: true };

    for (let attempt = 0; attempt < 3; attempt += 1) {
      if (Date.now() - started > totalMs) break outer;

      const body = { model, messages: toMessages(system, contents), max_tokens: 2000 };
      if (use.temperature) body.temperature = temperature;
      if (use.responseFormat) body.response_format = { type: 'json_object' };

      const res = await send(base, key, body, timeoutMs);

      if (res.status === 200) {
        try {
          return extractJson(res.text);
        } catch {
          console.error(`AI (${model}) returned text that is not valid JSON:`, String(res.text).slice(0, 200));
          continue;
        }
      }

      // Log the reason for the developer; never send the provider's raw error (or the key) to the browser.
      console.error(`AI ${res.status || 'no response'} (model ${model}, attempt ${attempt + 1}):`, res.detail);

      if (res.status === 401 || res.status === 403) throw new ApiError(502, 'The AI assistant is not available right now.');
      if (res.status === 400 && use.responseFormat && /response_format|json/i.test(res.detail ?? '')) {
        use.responseFormat = false;
        continue;
      }
      if (res.status === 400 && use.temperature && /temperature/i.test(res.detail ?? '')) {
        use.temperature = false;
        continue;
      }
      if (res.status === 0 || RETRYABLE.has(res.status)) {
        sawBusy = true;
        await sleep(700);
        continue;
      }
      break; // 404 (unknown model) and the like: next model
    }
  }

  throw new ApiError(
    502,
    sawBusy ? 'The AI assistant is very busy right now. Please try again in a moment.' : 'The AI assistant is unavailable right now.'
  );
}