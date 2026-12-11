import { universities, universityFields, majorsByField, preferredCities, budgetTiers, entryTestOptions } from '../data/mockUniversities';
import { studentAPI } from './api';
import { CONFIG } from './config';
import { mockDelay } from './mockClient';

const parseFee = (fee) => {
  const m = fee && fee.match(/([\d,]+)/);
  return m ? parseInt(m[1].replace(/,/g, ''), 10) : 0;
};

function computeMatch(uni, prefs) {
  let match = uni.match;
  const aggregate = Number(prefs.aggregate) || 0;

  if (aggregate > 0) {
    const gap = aggregate - uni.previousMerit;
    if (gap >= 0) match += 5;
    else if (gap >= -3) match += 1;
    else match -= 8;
  }

  const field = prefs.field || '';
  if (field) {
    const fieldHit =
      uni.field.toLowerCase().includes(field.toLowerCase()) ||
      uni.programs.some((p) => p.toLowerCase().includes(field.toLowerCase()));
    if (fieldHit) match += 5;
    else match -= 6;
  }

  if (prefs.city && uni.city === prefs.city) match += 4;

  return Math.max(45, Math.min(98, Math.round(match)));
}

export const universityService = {
  async getQuestionnaire() {
    if (!CONFIG.preferMock) {
      const { data } = await studentAPI.getUniversityOptions();
      return { ...data, source: 'live' };
    }
    await mockDelay(300);
    return {
      fields: universityFields,
      majorsByField,
      cities: preferredCities,
      budgetTiers,
      entryTests: entryTestOptions,
      source: 'demo',
    };
  },

  async getResults(prefs = {}) {
    if (!CONFIG.preferMock) {
      // Live: errors are thrown so the page can show them.
      const { data } = await studentAPI.getUniversityRecos(prefs);
      return { ...data, source: 'live' };
    }

    await mockDelay(1600);

    let list = [...universities];
    const field = prefs.field || '';
    if (field) {
      list = list.filter(
        (u) =>
          u.field.toLowerCase().includes(field.toLowerCase()) ||
          u.programs.some((p) => p.toLowerCase().includes(field.toLowerCase()))
      );
    }
    if (prefs.city) list = list.filter((u) => u.city === prefs.city);
    if (prefs.budget === 'low') list = list.filter((u) => parseFee(u.fee) > 0 && parseFee(u.fee) <= 100000);
    if (prefs.budget === 'mid') list = list.filter((u) => parseFee(u.fee) >= 100000 && parseFee(u.fee) <= 300000);

    const results = list
      .map((u) => ({ ...u, match: computeMatch(u, prefs) }))
      .sort((a, b) => b.match - a.match);

    return { results, profile: prefs, source: 'demo' };
  },

  async getUniversityById(id) {
    if (!CONFIG.preferMock) {
      const { data } = await studentAPI.getUniversityById(id);
      return { ...data, source: 'live' };
    }
    await mockDelay(300);
    const u = universities.find((x) => x.id === id);
    return u ? { ...u, match: computeMatch(u, {}), source: 'demo' } : null;
  },
};