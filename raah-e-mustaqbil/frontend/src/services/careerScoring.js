// GENERATED from backend/src/services. Do not edit this copy. Run "npm run sync:scoring" in backend.
// Fit-based scoring. Answers decide the ranking; base match is only a small tie-breaker.
// This file is copied to frontend/src/services by "npm run sync:scoring". Edit it here only.
import { FUTURE_OPTIONS, HOBBIES, SUBJECTS, WORK_TYPES, normalizeAnswers } from './answerKeys.js';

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
  Physics: ['Engineering', 'Technology'],
  Chemistry: ['Healthcare'],
  Biology: ['Healthcare'],
  'Computer Science': ['Technology', 'Design'],
  Economics: ['Business', 'Analytics', 'Finance'],
  'Business Studies': ['Business', 'Finance'],
  English: [],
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

// Keep the maps in step with the lists in answerKeys.js.
void SUBJECTS; void WORK_TYPES; void HOBBIES; void FUTURE_OPTIONS;

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

/** Explicit tags from the career's field: "Technology & Analytics" -> ["Technology", "Analytics"]. */
export const tagsOf = (career) =>
  String(career.field || '')
    .split(/[&,/]/)
    .map((t) => t.trim())
    .filter(Boolean);

const hasAnyAnswer = (a) =>
  Object.values(a).some((v) => (Array.isArray(v) ? v.length > 0 : Boolean(v)));

/**
 * @param {{ field: string, match?: number, baseMatch?: number }} career
 * @param {object} rawAnswers interview answers (any label wording)
 * @returns {{ score: number, fit: number, reasons: string[] }}
 */
export function scoreCareer(career, rawAnswers = {}) {
  const a = normalizeAnswers(rawAnswers);
  const tags = tagsOf(career);
  const has = (list = []) => list.some((t) => tags.includes(t));
  const reasons = [];
  let points = 0;

  const matchedSubjects = a.subjects.filter((s) => has(SUBJECT_MAP[s]));
  if (matchedSubjects.length) {
    points += 4 * matchedSubjects.length;
    reasons.push(`You enjoy ${matchedSubjects.join(', ')}, which connect to this field.`);
  }

  if (a.work && has(WORK_TYPE_MAP[a.work])) {
    points += 6;
    reasons.push(`You are interested in work that involves ${a.work.toLowerCase()}.`);
  }

  if (a.outside.includes('Coding & technology') && has(['Technology'])) {
    points += 3;
    reasons.push('Your interest in coding and technology lines up with this career.');
  }
  if ((a.outside.includes('Art & design') || a.outside.includes('Gaming')) && has(['Design'])) {
    points += 3;
    reasons.push('Your creative hobbies match the design side of this career.');
  }

  if (a.future && has(FUTURE_MAP[a.future])) {
    points += 3;
    reasons.push('It fits the future you described.');
  }

  if (a.results === 'excellent') points += 2;
  if (a.results === 'average' || a.results === 'improving') points -= 3;

  // No usable answers: stay neutral, so the base match alone does not decide.
  const fit = hasAnyAnswer(a) ? clamp(Math.round((points / MAX_FIT_POINTS) * 100), 0, 100) : 50;
  const base = Number(career.match ?? career.baseMatch ?? 60);
  const score = clamp(Math.round(FIT_WEIGHT * fit + BASE_WEIGHT * base), 40, 98);

  return { score, fit, reasons };
}