import { careerQuestions, careers } from '../data/mockCareers';
import { studentAPI } from './api';
import { CONFIG } from './config';
import { mockDelay } from './mockClient';

const WORK_TYPE_MAP = {
  'Building and creating things': ['Technology', 'Engineering', 'Design & Technology'],
  'Helping people directly': ['Healthcare', 'Education'],
  'Working with data and numbers': ['Analytics', 'Business', 'Finance & Business'],
  'Leading and managing teams': ['Business', 'Finance & Business'],
  'Designing and being creative': ['Design & Technology', 'Arts'],
  'Teaching and explaining ideas': ['Education', 'Research'],
};

const SUBJECT_MAP = {
  Mathematics: ['Technology', 'Engineering', 'Analytics', 'Finance & Business'],
  'Computer Science': ['Technology', 'Design & Technology'],
  Physics: ['Engineering', 'Technology'],
  Chemistry: ['Healthcare'],
  Biology: ['Healthcare'],
  Economics: ['Business', 'Analytics', 'Finance & Business'],
  'Business Studies': ['Business', 'Finance & Business'],
  'Arts & Design': ['Design & Technology', 'Arts'],
  Psychology: ['Healthcare', 'Education'],
};

function scoreCareer(career, answers) {
  let score = career.match;

  const subjects = answers.subjects || [];
  const work = answers.work || '';
  const outside = answers.outside || [];
  const results = answers.results || '';

  // Subject affinity
  subjects.forEach((s) => {
    if ((SUBJECT_MAP[s] || []).some((f) => career.field.includes(f))) score += 4;
  });

  // Work-type affinity
  (WORK_TYPE_MAP[work] || []).forEach((f) => {
    if (career.field.includes(f)) score += 6;
  });

  // Outside interests hint
  if (outside.includes('Coding & technology') && career.field.includes('Technology')) score += 3;
  if ((outside.includes('Art & design') || outside.includes('Gaming')) && career.field.includes('Design')) score += 3;

  // Result realism
  if (results.startsWith('Excellent')) score += 2;
  if (results.startsWith('Average')) score -= 3;

  return Math.max(40, Math.min(98, Math.round(score)));
}

export const careerService = {
  async getQuestions() {
    await mockDelay(300);
    return { questions: careerQuestions, source: 'demo' };
  },

  async generateReport(answers) {
    if (!CONFIG.preferMock) {
      try {
        const { data } = await studentAPI.getCareerRecos();
        return { ...data, source: 'live' };
      } catch {
        /* fall through to demo */
      }
    }

    await mockDelay(2400);
    const ranked = careers
      .map((c) => ({ ...c, match: scoreCareer(c, answers || {}) }))
      .sort((a, b) => b.match - a.match);

    return {
      top: ranked[0],
      alternatives: ranked.slice(0, 4),
      generatedAt: new Date().toISOString(),
      source: 'demo',
    };
  },

  async getCareerById(id) {
    await mockDelay(300);
    return careers.find((c) => c.id === id) || null;
  },
};