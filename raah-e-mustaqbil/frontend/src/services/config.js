/**
 * App configuration.
 *
 * The frontend is fully runnable on demo data. When a real backend is available
 * (the Express API at /api via the Vite proxy), set `preferMock` to `false` and
 * services will call the real endpoints and only fall back to demo data on failure.
 */
export const CONFIG = {
  preferMock: true,
  mockDelay: 750,
  appName: 'Raah-e-Mustaqbil',
  tagline: 'Har Pakistani Student Ka Haq Hai Guidance',
  productStatement: 'Your future should not depend on guesswork.',
};

export const isDemo = () => CONFIG.preferMock;
