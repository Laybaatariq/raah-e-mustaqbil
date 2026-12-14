import {
  LEVELS, GROUPS, MARKS, SUBJECTS, INTERESTS, WORK_STYLES, ENVIRONMENTS, GOALS,
  MAX_INTERESTS, MAX_GOALS, MAX_ABOUT, labelOf,
} from './interviewOptions';

/**
 * The questions the career assistant asks, in order. Every answer feeds the career matching on the server:
 *   level, group, marks        → study stage and how selective courses may be for the student
 *   strong / weak subjects     → subject fit (35% of the score)
 *   interests, about           → interest fit (25%); "about" is read for keywords too
 *   work style, environment    → work-style fit
 *   goals                      → goal fit
 *   further study, relocate    → notes and small score adjustments
 *
 * type: "single" | "multi" | "text" | "yesno"
 */
export const GREETING = [
  'Assalam o Alaikum! I’m Humraahi, your guide for Career Discovery.',
  'I’ll ask a few short questions about your studies, interests and goals. Your answers decide which careers I suggest, and there are no wrong answers.',
];

export const QUESTIONS = [
  { id: 'level', type: 'single', text: 'First, where are you in your education right now?', options: LEVELS },
  { id: 'group', type: 'single', text: 'Which study group or stream are you in, or planning to choose?', options: GROUPS },
  { id: 'marks', type: 'single', text: 'Roughly what percentage did you score in your last exam?', options: MARKS },
  {
    id: 'strongSubjects',
    type: 'multi',
    min: 1,
    max: 3,
    text: 'Which subjects are your strongest? Pick up to 3.',
    options: SUBJECTS,
  },
  {
    id: 'weakSubjects',
    type: 'multi',
    min: 0,
    max: 2,
    skipLabel: 'None in particular',
    text: 'And which do you find hardest? Pick up to 2, or tell me none.',
    options: (answers) => SUBJECTS.filter((s) => !(answers.strongSubjects ?? []).includes(s.id)),
  },
  {
    id: 'interests',
    type: 'multi',
    min: 1,
    max: MAX_INTERESTS,
    text: `Which topics interest you most? Pick up to ${MAX_INTERESTS}.`,
    options: INTERESTS,
  },
  {
    id: 'about',
    type: 'text',
    max: MAX_ABOUT,
    skipLabel: 'Skip this one',
    text: 'In your own words, what kind of work or problems excite you? A sentence or two is plenty.',
    placeholder: 'For example: I enjoy fixing computers and finding patterns in numbers…',
  },
  { id: 'workStyle', type: 'single', text: 'How do you like to work?', options: WORK_STYLES },
  { id: 'environment', type: 'single', text: 'And which kind of environment suits you?', options: ENVIRONMENTS },
  {
    id: 'goals',
    type: 'multi',
    min: 1,
    max: MAX_GOALS,
    text: `What matters most to you in a career? Pick up to ${MAX_GOALS}.`,
    options: GOALS,
  },
  {
    id: 'furtherStudy',
    type: 'yesno',
    text: 'Are you open to studying further after your first degree, such as a Master’s or professional exams?',
  },
  { id: 'relocate', type: 'yesno', text: 'Last one: would you move to another city for study or work?' },
];

export const FINAL_MESSAGE =
  'Thank you, that is everything I need. I’ll now match your answers with careers and show the results in the Recommendations tab.';

export function optionsFor(question, answers) {
  return typeof question.options === 'function' ? question.options(answers) : question.options ?? [];
}

const LABEL_SOURCES = {
  level: LEVELS,
  group: GROUPS,
  marks: MARKS,
  workStyle: WORK_STYLES,
  environment: ENVIRONMENTS,
};

/** The student's answer as it appears in the chat bubble. */
export function formatAnswer(question, value) {
  switch (question.type) {
    case 'single':
      return labelOf(LABEL_SOURCES[question.id] ?? [], value);
    case 'multi': {
      if (!value.length) return question.skipLabel ?? 'None';
      const source = question.id === 'goals' ? GOALS : question.id === 'interests' ? INTERESTS : SUBJECTS;
      return value.map((id) => labelOf(source, id)).join(', ');
    }
    case 'text':
      return value ? value : 'I’d rather skip this one.';
    case 'yesno':
      return value ? 'Yes' : 'No';
    default:
      return String(value);
  }
}

/** The request body for POST /api/career/interview. */
export function buildPayload(a) {
  return {
    level: a.level,
    group: a.group,
    marks: a.marks,
    strongSubjects: a.strongSubjects ?? [],
    weakSubjects: a.weakSubjects ?? [],
    interests: a.interests ?? [],
    about: (a.about ?? '').trim(),
    workStyle: a.workStyle,
    environment: a.environment,
    goals: a.goals ?? [],
    furtherStudy: a.furtherStudy,
    relocate: a.relocate,
  };
}