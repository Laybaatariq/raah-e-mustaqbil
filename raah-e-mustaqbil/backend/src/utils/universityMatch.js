import { THRESHOLDS } from './universityCatalog.js';

const MARKS_TOTAL = 1100; // Matric and Intermediate are both out of 1100
const round1 = (n) => Math.round(n * 10) / 10;

export const toPercent = (obtained) => (obtained / MARKS_TOTAL) * 100;

export function eligibilityFor(gap) {
  if (gap >= THRESHOLDS.likely) return 'likely';
  if (gap >= THRESHOLDS.borderline) return 'borderline';
  return 'unlikely';
}

/**
 * aggregate = matric% × weight + inter% × weight + test% × weight  (weights differ per university)
 * Returns the working so the details page can show every step.
 */
export function computeEstimate(uni, criteria) {
  const matricPct = toPercent(criteria.matricMarks);
  const interPct = toPercent(criteria.interMarks);
  const testPct = criteria.testPercent;

  const parts = [
    { key: 'matric', label: 'Matric marks', pct: matricPct, weight: uni.weights.matric },
    { key: 'inter', label: 'Intermediate marks', pct: interPct, weight: uni.weights.inter },
    { key: 'test', label: uni.testName ? `Entry test (${uni.testName})` : 'Entry test', pct: testPct, weight: uni.weights.test },
  ]
    .filter((p) => p.weight > 0)
    .map((p) => ({ ...p, pct: round1(p.pct), points: round1(p.pct * p.weight) }));

  const aggregate = matricPct * uni.weights.matric + interPct * uni.weights.inter + testPct * uni.weights.test;
  const gap = aggregate - uni.lastMerit;

  return {
    parts,
    aggregate: round1(aggregate),
    lastMerit: uni.lastMerit,
    gap: round1(gap),
    eligibility: eligibilityFor(gap),
  };
}

export const toPublic = (uni) => ({
  id: uni.id,
  name: uni.name,
  shortName: uni.shortName,
  city: uni.city,
  sector: uni.sector,
  fields: uni.fields,
  testName: uni.testName,
  weights: uni.weights,
  lastMerit: uni.lastMerit,
  feePerSemester: uni.feePerSemester,
  deadline: uni.deadline,
  testDate: uni.testDate ?? null,
  programs: uni.programs ?? [],
  website: uni.domain ? `https://${uni.domain}` : null,
  dataStatus: uni.dataStatus, // 'verified' | 'live' | 'partial' | 'sample'
  fieldStatus: uni.fieldStatus,
  sources: uni.sources ?? [],
  fetchedAt: uni.fetchedAt ?? null,
  lastVerified: uni.lastVerified,
});

/** Universities (already merged with live data) that fit the filters, each with the student's estimate, best merit gap first. */
export function matchUniversities(criteria, universities) {
  return universities.filter(
    (x) =>
      (criteria.field === 'any' || x.fields.includes(criteria.field)) &&
      (criteria.city === 'any' || x.city === criteria.city) &&
      (criteria.sector === 'any' || x.sector === criteria.sector) &&
      (criteria.maxFee == null || x.feePerSemester <= criteria.maxFee)
  )
    .map((x) => ({ ...toPublic(x), ...computeEstimate(x, criteria) }))
    .sort((a, b) => b.gap - a.gap || a.name.localeCompare(b.name));
}