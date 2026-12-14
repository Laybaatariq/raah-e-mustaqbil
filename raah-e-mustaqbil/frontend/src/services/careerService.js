import axios from 'axios';
import * as apiModule from './api';

/**
 * Career Discovery API (/api/career). Every result comes from the student's own interview answers,
 * which the server turns into recommendations and stores. There is no sample data.
 *
 * It reuses the axios instance from ./api.js when that file exports one
 * (so token refresh keeps working); if not, it falls back to its own client.
 */
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

const shared = apiModule.default ?? apiModule.api ?? apiModule.apiClient;
const client =
  shared && typeof shared.get === 'function'
    ? shared
    : axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api', timeout: 20000 });

if (client !== shared) {
  client.interceptors.request.use((cfg) => {
    const token = localStorage.getItem('accessToken');
    if (token) cfg.headers.Authorization = `Bearer ${token}`;
    return cfg;
  });
}

/** True when the app runs without the server (demo login or VITE_USE_MOCK is not "false"). */
export function isDemoMode() {
  if (USE_MOCK) return true;
  try {
    return JSON.parse(localStorage.getItem('user') || '{}').isDemo === true;
  } catch {
    return false;
  }
}

export const DEMO_MESSAGE =
  'Career Discovery builds your results from your own answers and saves them on the server, so it needs a real account. ' +
  'Set VITE_USE_MOCK=false in frontend/.env.local, restart the frontend, then register and sign in.';

const fail = (err) => {
  throw new Error(err?.response?.data?.error || err?.message || 'Something went wrong. Please try again.');
};

export async function getLatest() {
  try {
    const { data } = await client.get('/career/recommendations/latest');
    return data.result; // null when the student has not done an interview yet
  } catch (err) {
    return fail(err);
  }
}

export async function submitInterview(answers) {
  try {
    const { data } = await client.post('/career/interview', answers);
    return data.result;
  } catch (err) {
    return fail(err);
  }
}

export async function getHistory() {
  try {
    const { data } = await client.get('/career/history');
    return data.items;
  } catch (err) {
    return fail(err);
  }
}

export async function getHistoryItem(id) {
  try {
    const { data } = await client.get(`/career/history/${id}`);
    return data.result;
  } catch (err) {
    return fail(err);
  }
}

export async function getSaved() {
  try {
    const { data } = await client.get('/career/saved');
    return data.items;
  } catch (err) {
    return fail(err);
  }
}

export async function saveCareer(careerId) {
  try {
    await client.put(`/career/saved/${careerId}`);
  } catch (err) {
    fail(err);
  }
}

export async function unsaveCareer(careerId) {
  try {
    await client.delete(`/career/saved/${careerId}`);
  } catch (err) {
    fail(err);
  }
}

/** Is the AI chat switched on at the server (GEMINI_API_KEY set)? */
export async function getChatStatus() {
  try {
    const { data } = await client.get('/career/chat/status');
    return Boolean(data.ai);
  } catch {
    return false;
  }
}

/**
 * One turn of the AI chat. Send the whole conversation and the profile returned by the previous turn.
 * Returns { reply, profile, missing, ready, progress: { done, total } }.
 */
export async function chatTurn(messages, profile) {
  try {
    const { data } = await client.post('/career/chat', { messages, profile });
    return data;
  } catch (err) {
    return fail(err);
  }
}