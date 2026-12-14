import {
  CAREERS, SUBJECT_KEYS, SUBJECT_LABELS, INTEREST_LABELS, GOAL_LABELS, INTEREST_KEYWORDS,
} from './careerCatalog.js';

/**
 * Rule-based career matching. No AI is involved, so the same answers always give the same result.
 * Scores are "indicative": they say how closely a career lines up with the answers, nothing more.
 */
const WEIGHTS = {
  subjects: 0.35,
  interests: 0.25,
  goals: 0.15,
  workStyle: 0.1,
  group: 0.1,
  environment: 0.05,
};

const WORK_STYLE_PHRASE = {
  independent: 'analytical, independent',
  collaborative: 'collaborative, people-facing',
  mixed: 'varied, flexible',
};

const LOW_MARKS = new Set(['below60', '60-70']);

const clamp01 = (n) => Math.max(0, Math.min(1, n));
const escapeRe = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const list = (items) =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

/** Interest areas mentioned in the student's own words (matched on word starts). */
export function extractInterestsFromText(text) {
  const t = ` ${String(text ?? '').toLowerCase()} `;
  if (!t.trim()) return [];
  return Object.entries(INTEREST_KEYWORDS)
    .filter(([, words]) => words.some((w) => new RegExp(`(^|[^a-z])${escapeRe(w)}`).test(t)))
    .map(([key]) => key);
}

/** Turns the raw interview answers into the shape the scoring rules use. */
export function normaliseAnswers(raw) {
  const strong = raw.strongSubjects ?? [];
  const weak = (raw.weakSubjects ?? []).filter((s) => !strong.includes(s));
  const subjects = Object.fromEntries(
    SUBJECT_KEYS.map((k) => [k, strong.includes(k) ? 5 : weak.includes(k) ? 2 : 3])
  );

  const selectedInterests = raw.interests ?? [];
  const textInterests = extractInterestsFromText(raw.about).filter((i) => !selectedInterests.includes(i));

  return {
    level: raw.level,
    group: raw.group,
    marks: raw.marks,
    subjects,
    selectedInterests,
    textInterests,
    interests: [...selectedInterests, ...textInterests],
    workStyle: raw.workStyle,
    environment: raw.environment,
    goals: raw.goals ?? [],
    furtherStudy: raw.furtherStudy,
    relocate: raw.relocate,
  };
}

function subjectFit(career, ratings) {
  let total = 0;
  let weightSum = 0;
  for (const [key, weight] of Object.entries(career.subjects)) {
    weightSum += weight;
    total += weight * ((ratings[key] ?? 3) / 5);
  }
  return weightSum ? total / weightSum : 0.5;
}

// Share of a career's key tags that the student picked. No picks = neutral.
function overlapFit(wanted, chosen) {
  if (!chosen.length) return 0.5;
  const hits = wanted.filter((x) => chosen.includes(x)).length;
  return clamp01(hits / Math.min(wanted.length, 3));
}

export function scoreCareer(career, a) {
  const parts = {
    subjects: subjectFit(career, a.subjects),
    interests: overlapFit(career.interests, a.interests),
    goals: overlapFit(career.goals, a.goals),
    workStyle: career.workStyle[a.workStyle] ?? 0.5,
    environment: career.environment[a.environment] ?? 0.5,
    group: career.groups.includes(a.group) ? 1 : 0.4,
  };

  let total = 0;
  for (const [key, weight] of Object.entries(WEIGHTS)) total += weight * parts[key];

  let score = Math.round(total * 100);
  if (career.furtherStudy && a.furtherStudy === false) score -= 5;
  if (career.selective && LOW_MARKS.has(a.marks)) score -= 6;

  return { score: Math.max(0, Math.min(98, score)), parts };
}

function buildWhyFit(career, a, parts) {
  const items = [];

  const strong = Object.entries(career.subjects)
    .filter(([key, weight]) => weight >= 2 && a.subjects[key] >= 4)
    .sort((x, y) => y[1] - x[1])
    .map(([key]) => SUBJECT_LABELS[key]);
  if (strong.length) items.push(`Strong ${list(strong.slice(0, 2))} results`);

  const chosen = career.interests.filter((i) => a.selectedInterests.includes(i)).map((i) => INTEREST_LABELS[i]);
  if (chosen.length) items.push(`Stated interest in ${list(chosen.slice(0, 2))}`);

  const fromText = career.interests.filter((i) => a.textInterests.includes(i)).map((i) => INTEREST_LABELS[i]);
  if (fromText.length) items.push(`Your own description points to ${list(fromText.slice(0, 2))}`);

  if (parts.workStyle >= 0.8) items.push(`Preference for ${WORK_STYLE_PHRASE[a.workStyle]} work`);

  const matchedGoals = career.goals.filter((g) => a.goals.includes(g)).map((g) => GOAL_LABELS[g]);
  if (matchedGoals.length) items.push(`Priority on ${list(matchedGoals.slice(0, 2))}`);

  if (!items.length) items.push('Broad alignment with your overall answers');
  return items.slice(0, 4);
}

function buildConsider(career, a) {
  const items = [];

  if (career.selective && LOW_MARKS.has(a.marks)) {
    items.push('Admission is competitive, so strong marks matter; your current range may need to improve');
  }

  const weak = Object.entries(career.subjects).find(([key, weight]) => weight >= 2 && a.subjects[key] <= 2);
  if (weak) {
    items.push(`${SUBJECT_LABELS[weak[0]]} carries a lot of weight in this field and you rated it lower, so plan time to strengthen it`);
  }

  items.push(...career.consider);
  return items.slice(0, 3);
}

const MAX_PER_FIELD = 3;

/** Returns the best `limit` careers for the given (already validated) interview answers. */
export function buildRecommendations(rawAnswers, limit = 5) {
  const a = normaliseAnswers(rawAnswers);

  const ranked = CAREERS.map((career) => {
    const { score, parts } = scoreCareer(career, a);
    return { career, score, parts };
  }).sort((x, y) => y.score - x.score || x.career.title.localeCompare(y.career.title));

  // Keep the list varied: at most MAX_PER_FIELD careers from one field, then fill any gaps by rank.
  const picked = [];
  const perField = {};
  for (const item of ranked) {
    if (picked.length === limit) break;
    const n = perField[item.career.field] ?? 0;
    if (n < MAX_PER_FIELD) {
      picked.push(item);
      perField[item.career.field] = n + 1;
    }
  }
  for (const item of ranked) {
    if (picked.length === limit) break;
    if (!picked.includes(item)) picked.push(item);
  }
  picked.sort((x, y) => y.score - x.score || x.career.title.localeCompare(y.career.title));

  return picked.map(({ career, score, parts }) => ({
    careerId: career.id,
    title: career.title,
    field: career.field,
    score,
    description: career.description,
    whyFit: buildWhyFit(career, a, parts),
    consider: buildConsider(career, a),
    roadmap: career.roadmap,
    degrees: career.degrees,
    entry: career.entry ?? [],
    lastVerified: career.lastVerified ?? null,
  }));
}