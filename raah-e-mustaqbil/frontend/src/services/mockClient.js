/**
 * Mock helpers — introduce realistic latency and tag demo payloads so the UI
 * can always tell the user when it is showing demonstration data.
 */
import { CONFIG } from './config';

export const mockDelay = (ms = CONFIG.mockDelay) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockResolve = (data, ms) =>
  mockDelay(ms).then(() => ({ ...data, source: 'demo' }));

export const mockArray = (items, ms) =>
  mockDelay(ms).then(() => items.map((i) => ({ ...i, source: 'demo' })));
