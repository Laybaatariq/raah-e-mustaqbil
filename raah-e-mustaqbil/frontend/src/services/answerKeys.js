// GENERATED from backend/src/services. Do not edit this copy. Run "npm run sync:scoring" in backend.
// Stable answer keys. Interview labels can be reworded without breaking scoring.
// Matching ignores case, spaces and punctuation, so "Art & design" and "Art and design" are equal.

export const SUBJECTS = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
  'Economics', 'Business Studies', 'English', 'Arts & Design', 'Psychology',
];

export const WORK_TYPES = [
  'Building and creating things',
  'Helping people directly',
  'Working with data and numbers',
  'Leading and managing teams',
  'Designing and being creative',
  'Teaching and explaining ideas',
];

// Only these hobbies affect scoring. Others are ignored.
export const HOBBIES = ['Coding & technology', 'Art & design', 'Gaming'];

export const FUTURE_OPTIONS = [
  'Working abroad with global opportunities',
  'Building my own business or startup',
  'Research and academia',
  'Government service and public sector',
  'A stable career with clear growth',
];

const slug = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '');

const pick = (list, input) => list.find((item) => slug(item) === slug(input)) ?? null;

/** Results are matched by their start, so the range text can change without breaking scoring. */
export function resultLevel(input) {
  const s = String(input ?? '');
  if (s.startsWith('Excellent')) return 'excellent';
  if (s.startsWith('Very Good')) return 'very_good';
  if (s.startsWith('Good')) return 'good';
  if (s.startsWith('Average')) return 'average';
  if (s.startsWith('Working to improve')) return 'improving';
  return null;
}

/** Turns raw interview answers into canonical values. Unknown answers become null or are dropped. */
export function normalizeAnswers(a = {}) {
  return {
    subjects: (a.subjects || []).map((s) => pick(SUBJECTS, s)).filter(Boolean),
    work: pick(WORK_TYPES, a.work),
    outside: (a.outside || []).map((o) => pick(HOBBIES, o)).filter(Boolean),
    results: resultLevel(a.results),
    future: pick(FUTURE_OPTIONS, a.future),
  };
}