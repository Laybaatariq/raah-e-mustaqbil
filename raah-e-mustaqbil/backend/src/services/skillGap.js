import { z } from 'zod';
import { llmEnabled, generateJSON } from './llm.js';

// A skill counts as a strength at or above this self-rated level.
const HAVE_THRESHOLD = 70;

/**
 * Pure function: compares the student's self-rated levels with the benchmark for each skill.
 * @param {Array<{name, desc, target, why}>} requirements
 * @param {Array<{name, level}>} skillLevels  from the student's profile
 */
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

  // Each skill contributes up to its benchmark, so readiness reaches 100 only when every target is met.
  const readiness = Math.round(
    (rows.reduce((acc, r) => acc + Math.min(r.level / r.target, 1), 0) / rows.length) * 100
  );

  return {
    readiness,
    haveSkills: rows.filter((r) => r.status === 'have').sort((a, b) => b.level - a.level),
    developSkills: rows.filter((r) => r.status === 'develop').sort((a, b) => b.gap - a.gap),
  };
}

const summarySchema = z.object({ summary: z.string().max(400) });

/**
 * Optional AI summary of the gap. Only skill names and levels are sent, no personal details.
 * Returns null if the LLM is off or fails, so the page still works.
 */
export async function skillGapSummary(careerTitle, result) {
  if (!llmEnabled()) return null;

  const payload = {
    career: careerTitle,
    readiness: result.readiness,
    strengths: result.haveSkills.map((s) => ({ name: s.name, level: s.level })),
    growthAreas: result.developSkills.map((s) => ({ name: s.name, level: s.level, target: s.target })),
  };

  const prompt = `You are a career counselor for students in Pakistan.
Write ONE short encouraging paragraph (max 3 sentences) about this student's readiness for the career.
Mention the top 2 growth areas by name. Do not invent facts or numbers beyond the data.
Return ONLY JSON: {"summary": "..."}

DATA:
${JSON.stringify(payload, null, 2)}`;

  try {
    const raw = await generateJSON(prompt);
    return summarySchema.parse(raw).summary;
  } catch (err) {
    console.warn('Skill gap summary skipped:', err.message);
    return null;
  }
}