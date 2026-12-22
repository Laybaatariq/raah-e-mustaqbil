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

export function approximateProfile(uni) {
  const health = uni.fields?.includes('health');
  const publicUniversity = uni.sector === 'public';
  return {
    weights: { matric: 0.1, inter: 0.4, test: 0.5 },
    lastMerit: health ? (publicUniversity ? 82 : 72) : (publicUniversity ? 75 : 65),
    feePerSemester: health
      ? (publicUniversity ? 120000 : 250000)
      : (publicUniversity ? 45000 : 180000),
    deadlineLabel: 'Usually Aug-Oct',
  };
}

export function computeEstimate(uni, criteria) {
  const L = level(uni);
  const approximate = approximateProfile(uni);
  const w = L.weights ?? approximate.weights;
  const lastMerit = L.lastMerit ?? approximate.lastMerit;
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
  const gap = aggregate - lastMerit;

  return {
    parts,
    aggregate: round1(aggregate),
    lastMerit,
    isApproximate: L.lastMerit == null || L.weights == null,
    gap: round1(gap),
    eligibility: eligibilityFor(gap),
  };
}

// Flattens the undergraduate figures, so the frontend keeps the same field names
export const toPublic = (uni) => {
  const L = level(uni);
  const approximate = approximateProfile(uni);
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
    approximateLastMerit: L.lastMerit == null ? approximate.lastMerit : null,
    approximateFeePerSemester: L.feePerSemester == null ? approximate.feePerSemester : null,
    approximateDeadlineLabel: L.deadline == null ? approximate.deadlineLabel : null,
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