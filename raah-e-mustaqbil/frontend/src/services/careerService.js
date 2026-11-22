import { careerQuestions, careers } from '../data/mockCareers';
import { studentAPI } from './api';
import { CONFIG } from './config';
import { mockDelay } from './mockClient';

// Demo-mode scoring. Same rules as backend/src/services/careerScoring.js. Keep them in sync.
const WORK_TYPE_MAP = {
  'Building and creating things': ['Technology', 'Engineering', 'Design'],
  'Helping people directly': ['Healthcare', 'Education'],
  'Working with data and numbers': ['Analytics', 'Business', 'Finance'],
  'Leading and managing teams': ['Business', 'Finance'],
  'Designing and being creative': ['Design', 'Arts'],
  'Teaching and explaining ideas': ['Education', 'Research'],
};

const SUBJECT_MAP = {
  Mathematics: ['Technology', 'Engineering', 'Analytics', 'Finance'],
  'Computer Science': ['Technology', 'Design'],
  Physics: ['Engineering', 'Technology'],
  Chemistry: ['Healthcare'],
  Biology: ['Healthcare'],
  Economics: ['Business', 'Analytics', 'Finance'],
  'Business Studies': ['Business', 'Finance'],
  'Arts & Design': ['Design', 'Arts'],
  Psychology: ['Healthcare', 'Education'],
};

const FUTURE_MAP = {
  'Working abroad with global opportunities': ['Technology', 'Engineering', 'Healthcare'],
  'Building my own business or startup': ['Business', 'Technology'],
  'Research and academia': ['Research', 'Education'],
  'Government service and public sector': ['Engineering', 'Education', 'Business'],
  'A stable career with clear growth': ['Finance', 'Healthcare', 'Engineering'],
};

const MAX_FIT_POINTS = 30;
const FIT_WEIGHT = 0.85;
const BASE_WEIGHT = 0.15;

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const hasAnyAnswer = (answers) =>
  Object.values(answers).some((v) => (Array.isArray(v) ? v.length > 0 : Boolean(v)));

export function scoreCareer(career, answers = {}) {
  const field = career.field || '';
  const hit = (list = []) => list.some((f) => field.includes(f));
  const reasons = [];
  let points = 0;

  const matchedSubjects = (answers.subjects || []).filter((s) => hit(SUBJECT_MAP[s]));
  if (matchedSubjects.length) {
    points += 4 * matchedSubjects.length;
    reasons.push(`You enjoy ${matchedSubjects.join(', ')}, which connect to this field.`);
  }

  if (answers.work && hit(WORK_TYPE_MAP[answers.work])) {
    points += 6;
    reasons.push(`You are interested in work that involves ${answers.work.toLowerCase()}.`);
  }

  const outside = answers.outside || [];
  if (outside.includes('Coding & technology') && hit(['Technology'])) {
    points += 3;
    reasons.push('Your interest in coding and technology lines up with this career.');
  }
  if ((outside.includes('Art & design') || outside.includes('Gaming')) && hit(['Design'])) {
    points += 3;
    reasons.push('Your creative hobbies match the design side of this career.');
  }

  if (answers.future && hit(FUTURE_MAP[answers.future])) {
    points += 3;
    reasons.push('It fits the future you described.');
  }

  if (answers.results?.startsWith('Excellent')) points += 2;
  if (answers.results?.startsWith('Average') || answers.results === 'Working to improve') points -= 3;

  const fit = hasAnyAnswer(answers) ? clamp(Math.round((points / MAX_FIT_POINTS) * 100), 0, 100) : 50;
  const base = Number(career.match ?? 60);
  const score = clamp(Math.round(FIT_WEIGHT * fit + BASE_WEIGHT * base), 40, 98);

  return { score, reasons };
}

export const careerService = {
    async getQuestions() {
    if (!CONFIG.preferMock) {
      const { data } = await studentAPI.getCareerQuestions();
      if (!Array.isArray(data?.questions)) {
        throw new Error('The questions could not be loaded from the server.');
      }
      return { questions: data.questions, source: 'live' };
    }
    await mockDelay(300);
    return { questions: careerQuestions, source: 'demo' };
  },

  async generateReport(answers) {
    if (!CONFIG.preferMock) {
      const { data } = await studentAPI.getCareerRecos(answers);
      return { ...data, source: 'live' };
    }

    await mockDelay(2400);
    const ranked = careers
      .map((c) => {
        const { score, reasons } = scoreCareer(c, answers || {});
        return {
          ...c,
          match: score,
          why: reasons.length ? reasons : ['It matches several of your answers.'],
          explainedBy: 'rules',
        };
      })
      .sort((a, b) => b.match - a.match);

    return {
      top: ranked[0],
      alternatives: ranked.slice(1, 5),
      generatedAt: new Date().toISOString(),
      source: 'demo',
    };
  },
};