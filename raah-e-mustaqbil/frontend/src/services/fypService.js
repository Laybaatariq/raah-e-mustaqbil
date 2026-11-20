import { fypQuestions, fypTopics } from '../data/mockFyp';
import { studentAPI } from './api';
import { CONFIG } from './config';
import { mockDelay } from './mockClient';

export const fypService = {
  async getQuestions() {
    await mockDelay(300);
    return { ...fypQuestions, source: 'demo' };
  },

  async generateIdeas(prefs = {}) {
    if (!CONFIG.preferMock) {
      try {
        const { data } = await studentAPI.getFyp();
        return { ...data, source: 'live' };
      } catch {
        /* fall through to demo */
      }
    }

    await mockDelay(1800);

    let list = [...fypTopics];
    if (prefs.major) {
      list = list.filter((t) => t.major === prefs.major || (prefs.major === 'Software Engineering' && t.major === 'Computer Science'));
    }
    if (prefs.technology && prefs.technology.length) {
      list = list.filter((t) =>
        t.techStack.some((tech) => prefs.technology.some((p) => tech.toLowerCase().includes(p.toLowerCase()) || p.toLowerCase().includes(tech.toLowerCase())))
      );
    }
    if (prefs.difficulty && prefs.difficulty !== 'Any') list = list.filter((t) => t.difficulty === prefs.difficulty);

    if (list.length === 0) list = [...fypTopics];

    const interestBoost = (prefs.interests || []).length * 2;
    const results = list.map((t) => ({ ...t, match: Math.max(55, Math.min(96, t.match + interestBoost)) }));

    return { results, source: 'demo' };
  },

  async getTopicById(id) {
    await mockDelay(300);
    return fypTopics.find((t) => t.id === id) || null;
  },
};