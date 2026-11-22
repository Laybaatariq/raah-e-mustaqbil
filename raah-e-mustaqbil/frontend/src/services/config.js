/**
 * Mode is set in frontend/.env.local:
 *   VITE_USE_MOCK=false   -> live mode (backend)
 *   VITE_USE_MOCK=true    -> demo mode (default if the variable is missing)
 */
export const CONFIG = {
  preferMock: import.meta.env.VITE_USE_MOCK !== 'false',
  mockDelay: 750,
  appName: 'Raah-e-Mustaqbil',
  tagline: 'Har Pakistani Student Ka Haq Hai Guidance',
  productStatement: 'Your future should not depend on guesswork.',
};

export const isDemo = () => CONFIG.preferMock;

if (import.meta.env.DEV) {
  console.log('[config] VITE_USE_MOCK =', JSON.stringify(import.meta.env.VITE_USE_MOCK), '| preferMock =', CONFIG.preferMock);
}