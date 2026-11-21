import { CONFIG } from './config';
import { mockDelay } from './mockClient';
import { studentAPI } from './api';
import { skillRequirements } from '../data/skillRequirements';

// Same rules as backend/src/services/skillGap.js
const HAVE_THRESHOLD = 70;

export function analyzeSkillGap(requirements, skillLevels = []) {
  const levelOf = new Map(skillLevels.map((s) => [s.name.trim().toLowerCase(), s.level]));

  const rows = requirements.map((req) => {
    const level = levelOf.get(req.name.trim().toLowerCase()) ?? 0;
    return {
      ...req,
      level,
      gap: Math.max(req.target - level, 0),
      status: level >= HAVE_THRESHOLD ? 'have' : 'develop',
    };
  });

  const readiness = Math.round(
    (rows.reduce((acc, r) => acc + Math.min(r.level / r.target, 1), 0) / rows.length) * 100
  );

  return {
    readiness,
    haveSkills: rows.filter((r) => r.status === 'have').sort((a, b) => b.level - a.level),
    developSkills: rows.filter((r) => r.status === 'develop').sort((a, b) => b.gap - a.gap),
  };
}

export const skillGapService = {
  async getSkillGap(careerId, skillLevels = []) {
    if (!CONFIG.preferMock) {
      try {
        const { data } = await studentAPI.getSkillGap(careerId);
        return { ...data, source: 'live' };
      } catch {
        /* backend unavailable: fall through to local calculation */
      }
    }
    await mockDelay(300);
    const requirements = skillRequirements[careerId];
    if (!requirements) return null;
    return { careerId, ...analyzeSkillGap(requirements, skillLevels), summary: null, source: 'demo' };
  },
};