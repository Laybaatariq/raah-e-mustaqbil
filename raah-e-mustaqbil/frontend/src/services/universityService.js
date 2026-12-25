import axios from 'axios';
import * as apiModule from './api';

/**
 * University Match API (/api/universities). Results are calculated on the server from the student's own marks.
 * Reuses the axios instance from ./api.js (so token refresh works) when it exists.
 */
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

export const DEMO_MESSAGE =
  'University Match calculates from your own marks on the server, so it needs a real account. ' +
  'Set VITE_USE_MOCK=false in frontend/.env.local, restart the frontend, then register and sign in.';

const fail = (err) => {
  throw new Error(err?.response?.data?.error || err?.message || 'Something went wrong. Please try again.');
};

export async function getOptions() {
  try {
    return (await client.get('/universities/options')).data;
  } catch (err) {
    return fail(err);
  }
}

export async function getCriteria() {
  try {
    return (await client.get('/universities/criteria')).data.criteria;
  } catch (err) {
    return fail(err);
  }
}

/** Returns { criteria, total, results, meta }. The server remembers the criteria. */
export async function runMatch(criteria) {
  try {
    return (await client.post('/universities/match', criteria, { timeout: 20000 })).data;
  } catch (err) {
    return fail(err);
  }
}

export async function getLatestMatch() {
  try {
    return (await client.get('/universities/match/latest')).data.match;
  } catch (err) {
    return fail(err);
  }
}

export async function getSaved() {
  try {
    return (await client.get('/universities/saved')).data.items;
  } catch (err) {
    return fail(err);
  }
}

export async function saveUniversity(id) {
  try {
    await client.put(`/universities/saved/${id}`);
  } catch (err) {
    fail(err);
  }
}

export async function unsaveUniversity(id) {
  try {
    await client.delete(`/universities/saved/${id}`);
  } catch (err) {
    fail(err);
  }
}

/** Returns { university, estimate, meta }. estimate is null until the student has searched once. */
export async function getUniversity(id) {
  try {
    return (await client.get(`/universities/${id}`)).data;
  } catch (err) {
    return fail(err);
  }
}

/** Reads the latest values from the university's website. */
export async function refreshUniversity(id) {
  try {
    return (await client.post(`/universities/${id}/refresh`)).data;
  } catch (err) {
    return fail(err);
  }
}