import * as gemini from './gemini.js';
import * as compat from './openaiCompat.js';

/**
 * One entry point for the AI, whichever provider you use. Set in backend/.env:
 *   LLM_PROVIDER=gemini   (default; needs GEMINI_API_KEY)
 *   LLM_PROVIDER=openai   (any OpenAI-compatible provider; needs LLM_BASE_URL, LLM_API_KEY, LLM_MODEL)
 */
const useCompat = () => ['openai', 'openai-compatible'].includes((process.env.LLM_PROVIDER ?? '').trim().toLowerCase());

export const llmProvider = () => (useCompat() ? 'openai' : 'gemini');
export const isAiEnabled = () => (useCompat() ? compat.isEnabled() : gemini.isAiEnabled());
export const generateJson = (options) => (useCompat() ? compat.generateJson(options) : gemini.generateJson(options));