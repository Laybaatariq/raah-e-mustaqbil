import { authAPI } from './api';
import { CONFIG } from './config';
import { mockDelay } from './mockClient';

const nameFromEmail = (email = '') => {
  const local = email.split('@')[0] || 'Student';
  return local
    .split(/[._-]/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ') || 'Student';
};

/**
 * Authentication service.
 * Uses the real backend when CONFIG.preferMock is false; otherwise returns a
 * clearly-labeled demo session so the whole app is explorable offline.
 */
export const authService = {
  async login(email, password) {
    if (!email || !password) throw new Error('Email and password are required.');

    if (!CONFIG.preferMock) {
      try {
        const { data } = await authAPI.login(email, password);
        return { ...data, isDemo: false };
      } catch (err) {
        throw new Error(err.response?.data?.error || 'Unable to sign in.');
      }
    }

    await mockDelay(900);
    return {
      accessToken: 'demo-access-token',
      refreshToken: 'demo-refresh-token',
      role: 'student',
      isDemo: true,
      user: {
        id: 'demo-student',
        email: email.toLowerCase(),
        name: nameFromEmail(email),
        role: 'student',
      },
    };
  },

  async register(payload) {
    if (!payload.email || !payload.password) throw new Error('Email and password are required.');

    if (!CONFIG.preferMock) {
      try {
        const { data } = await authAPI.register(payload);
        return { ...data, isDemo: false };
      } catch (err) {
        throw new Error(err.response?.data?.error || 'Unable to create account.');
      }
    }

    await mockDelay(1000);
    return {
      message: 'Student account created',
      isDemo: true,
      user: {
        id: 'demo-student',
        email: payload.email.toLowerCase(),
        name: payload.name || nameFromEmail(payload.email),
        role: 'student',
      },
    };
  },

  async forgotPassword(email) {
    await mockDelay(900);
    return { ok: true, emailed: email };
  },
};