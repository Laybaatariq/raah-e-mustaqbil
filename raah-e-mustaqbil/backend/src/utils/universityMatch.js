import { THRESHOLDS } from './universityCatalog.js';

const MARKS_TOTAL = 1100;
const round1 = (n) => Math.round(n * 10) / 10;
export const toPercent = (obtained) => (obtained / MARKS_TOTAL) * 100;

export function eligibilityFor(gap) {
  if (gap >= THRESHOLDS.likely) return 'likely';
  if (gap >= THRESHOLDS.borderline) return 'borderline';
  return 'unlikely';
}

// Undergraduate figures live under levels.undergraduate
const level = (uni) => uni.levels?.undergraduate ?? {};

const UI_STATUS = { live: 'live', partial: 'partial', pending: 'sample', unavailable: 'sample' };

export function computeEstimate(uni, criteria) {
  const L = level(uni);
  if (!L.canEstimate) {
    return { parts: [], aggregate: null, lastMerit: L.lastMerit ?? null, gap: null, eligibility: 'unknown' };
  }
  const w = L.weights;
  const matricPct = toPercent(criteria.matricMarks);
  const interPct = toPercent(criteria.interMarks);
  const testPct = criteria.testPercent;

  const parts = [
    { key: 'matric', label: 'Matric marks', pct: matricPct, weight: w.matric },
    { key: 'inter', label: 'Intermediate marks', pct: interPct, weight: w.inter },
    { key: 'test', label: L.testName ? `Entry test (${L.testName})` : 'Entry test', pct: testPct, weight: w.test },
  ]
    .filter((p) => p.weight > 0)
    .map((p) => ({ ...p, pct: round1(p.pct), points: round1(p.pct * p.weight) }));

  const aggregate = matricPct * w.matric + interPct * w.inter + testPct * w.test;
  const gap = aggregate - L.lastMerit;

  return {
    parts,
    aggregate: round1(aggregate),
    lastMerit: L.lastMerit,
    gap: round1(gap),
    eligibility: eligibilityFor(gap),
  };
}

// Flattens the undergraduate figures, so the frontend keeps the same field names
export const toPublic = (uni) => {
  const L = level(uni);
  return {
    id: uni.id,
    name: uni.name,
    shortName: uni.shortName,
    city: uni.city,
    sector: uni.sector,
    fields: uni.fields,
    testName: L.testName ?? null,
    weights: L.weights ?? null,
    lastMerit: L.lastMerit ?? null,
    feePerSemester: L.feePerSemester ?? null,
    deadline: L.deadline ?? null,
    testDate: L.testDate ?? null,
    programs: L.programs ?? [],
    website: uni.domain ? `https://${uni.domain}` : null,
    dataStatus: UI_STATUS[L.status] ?? 'sample',
    sources: L.sources ?? [],
    fetchedAt: L.fetchedAt ?? null,
    lastVerified: null,
  };
};

export function matchUniversities(criteria, universities) {
  return universities
    .filter((x) => {
      const L = level(x);
      return (
        (criteria.field === 'any' || x.fields.includes(criteria.field)) &&
        (criteria.city === 'any' || x.city === criteria.city) &&
        (criteria.sector === 'any' || x.sector === criteria.sector)
      );
    })
    .map((x) => ({ ...toPublic(x), ...computeEstimate(x, criteria) }))
    .sort((a, b) => (b.gap ?? -999) - (a.gap ?? -999) || a.name.localeCompare(b.name));
}