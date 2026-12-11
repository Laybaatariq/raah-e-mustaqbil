import { futurePaths } from '../data/futurePaths.js';

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const includesCI = (a, b) => String(a ?? '').toLowerCase().includes(String(b ?? '').toLowerCase());

/** "PKR 255,000 / year" -> 255000. Returns 0 when no number is found. */
export function parseFee(fee) {
  const m = String(fee || '').match(/([\d,]+)/);
  return m ? parseInt(m[1].replace(/,/g, ''), 10) : 0;
}

const inBudget = (fee, budget) => {
  if (budget === 'low') return fee > 0 && fee <= 100000;
  if (budget === 'mid') return fee >= 100000 && fee <= 300000;
  if (budget === 'high') return fee >= 300000;
  return true;
};

const fieldHit = (u, field) => includesCI(u.field, field) || u.programs.some((p) => includesCI(p, field));

/**
 * Degree names a career needs, from the future simulator's content.
 * "BS Computer Science or BS Software Engineering (4 Years)" -> ["BS Computer Science", "BS Software Engineering"]
 */
export function programKeywords(careerId) {
  const path = futurePaths[careerId];
  if (!path) return [];
  return path.degree
    .replace(/\(.*?\)/g, '')
    .split(/ or |\//)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Filters and ranks universities. Scoring rules match the frontend demo.
 * @param {Array} docs university documents
 * @param {{aggregate?: number, field?: string, city?: string, budget?: string}} prefs
 * @param {string[]} keywords degree names from programKeywords()
 */
export function matchUniversities(docs, prefs = {}, keywords = []) {
  const aggregate = Number(prefs.aggregate) || 0;

  let list = docs;
  if (prefs.field) list = list.filter((u) => fieldHit(u, prefs.field));
  if (prefs.city) list = list.filter((u) => u.city === prefs.city);
  if (prefs.budget) list = list.filter((u) => inBudget(u.feeAmount, prefs.budget));

  return list
    .map((u) => {
      let match = u.baseMatch;
      let eligible = null;
      let gap = null;

      if (aggregate > 0) {
        gap = Math.round((aggregate - u.previousMerit) * 10) / 10;
        eligible = gap >= 0;
        if (gap >= 0) match += 5;
        else if (gap >= -3) match += 1;
        else match -= 8;
      }

      if (prefs.field) match += fieldHit(u, prefs.field) ? 5 : -6;
      if (prefs.city && u.city === prefs.city) match += 4;

      const careerFit =
        keywords.length > 0 &&
        u.programs.some((p) => keywords.some((k) => includesCI(p, k) || includesCI(k, p)));
      if (careerFit) match += 5;

      return {
        id: u.uniId,
        shortName: u.shortName,
        name: u.name,
        city: u.city,
        province: u.province,
        type: u.type,
        field: u.field,
        tier: u.tier,
        fee: u.fee,
        blurb: u.blurb,
        programs: u.programs,
        entryTests: u.entryTests,
        deadline: u.deadline,
        aggregate: u.aggregate,
        previousMerit: u.previousMerit,
        match: clamp(Math.round(match), 45, 98),
        eligible,
        gap,
        careerFit,
      };
    })
    .sort((a, b) => b.match - a.match);
}