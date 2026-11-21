import 'dotenv/config';

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: Number(process.env.PORT) || 5000,
  MONGODB_URI: process.env.MONGODB_URI || '',
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || '',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || '',
  ACCESS_TTL: process.env.ACCESS_TTL || '15m',
  REFRESH_TTL_DAYS: Number(process.env.REFRESH_TTL_DAYS) || 7,
  CLIENT_URL: process.env.CLIENT_URL || 'http://localhost:3000',
  BCRYPT_ROUNDS: Number(process.env.BCRYPT_ROUNDS) || 10,
  AUTH_RATE_LIMIT: Number(process.env.AUTH_RATE_LIMIT) || 30,
  // Optional. Without a key the app still works, using rule-based explanations.
  GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  GEMINI_MODEL: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
  LLM_TIMEOUT_MS: Number(process.env.LLM_TIMEOUT_MS) || 15000,
};

/** Called by server.js and seed.js before booting. Fails fast with a clear message. */
export function assertEnv() {
  const missing = ['MONGODB_URI', 'JWT_ACCESS_SECRET', 'JWT_REFRESH_SECRET'].filter((k) => !env[k]);
  if (missing.length) {
    console.error(`Missing required env vars: ${missing.join(', ')}. Copy .env.example to .env and fill them in.`);
    process.exit(1);
  }
  if (env.NODE_ENV === 'production') {
    const weak = [env.JWT_ACCESS_SECRET, env.JWT_REFRESH_SECRET].some((s) => s.length < 32);
    if (weak) {
      console.error('JWT secrets must be at least 32 characters in production.');
      process.exit(1);
    }
  }
}