// Rule-based scoring. Same weights as the frontend's careerService.scoreCareer,
// plus the "future" answer (which the frontend collects but never used).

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

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

/**
 * @param {{ field: string, baseMatch?: number, match?: number }} career
 * @param {object} answers validated answers
 * @returns {{ score: number, reasons: string[] }}
 */
export function scoreCareer(career, answers = {}) {
  const field = career.field || '';
  const hit = (list = []) => list.some((f) => field.includes(f));
  const reasons = [];
  let score = Number(career.match ?? career.baseMatch ?? 60);

  const subjects = answers.subjects || [];
  const matchedSubjects = subjects.filter((s) => hit(SUBJECT_MAP[s]));
  if (matchedSubjects.length) {
    score += 4 * matchedSubjects.length;
    reasons.push(`You enjoy ${matchedSubjects.join(', ')}, which connect to this field.`);
  }

  if (answers.work && hit(WORK_TYPE_MAP[answers.work])) {
    score += 6;
    reasons.push(`You are interested in work that involves ${answers.work.toLowerCase()}.`);
  }

  const outside = answers.outside || [];
  if (outside.includes('Coding & technology') && hit(['Technology'])) {
    score += 3;
    reasons.push('Your interest in coding and technology lines up with this career.');
  }
  if ((outside.includes('Art & design') || outside.includes('Gaming')) && hit(['Design'])) {
    score += 3;
    reasons.push('Your creative hobbies match the design side of this career.');
  }

  if (answers.future && hit(FUTURE_MAP[answers.future])) {
    score += 3;
    reasons.push('It fits the future you described.');
  }

  if (answers.results?.startsWith('Excellent')) score += 2;
  if (answers.results?.startsWith('Average') || answers.results === 'Working to improve') score -= 3;

  return { score: clamp(Math.round(score), 40, 98), reasons };
}