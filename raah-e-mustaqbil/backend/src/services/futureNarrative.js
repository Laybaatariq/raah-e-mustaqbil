import { z } from 'zod';
import { cacheKey, getCached, setCached } from './aiCache.js';
import { generateJSON, llmEnabled } from './llm.js';

const LABELS = [
  'Current starting point',
  'Target career',
  'Degree program',
  'Core skills',
  'Projects',
  'Final year project',
  'Experience',
  'Career roles',
];

const schema = z.object({
  summary: z.string().max(400),
  milestones: z.array(z.object({ label: z.string(), note: z.string().max(220) })).max(8),
});

const NUMBER = /\d+(\.\d+)?/g;

function profileFacts(profile) {
  if (!profile) return {};
  return {
    currentStudy: profile.currentStudy,
    semester: profile.semester,
    aggregate: profile.aggregate,
    cgpa: profile.cgpa,
    skills: profile.skills,
    interests: profile.interests,
    careerGoals: profile.careerGoals,
  };
}

function buildPrompt(payload) {
  return `You are a career counselor for students in Pakistan, writing a short personal note for each step of a career path.

Rules:
- Use ONLY the facts in DATA. Do not add degrees, universities, salaries, statistics or dates.
- Never change a title or a fact. Only write the "note" for each step, in 1 to 2 short sentences.
- If the student's marks or study are missing, suggest adding them in the Profile. Do not guess them.
- Write a "summary" of 2 sentences: why this path suits this student.
- Use simple, encouraging English.
- Return ONLY JSON, in this shape:
{"summary": "...", "milestones": [{"label": "...", "note": "..."}]}
Include one item per label in DATA.milestones.

DATA:
${JSON.stringify(payload, null, 2)}`;
}

/**
 * Adds a personal summary and a note per milestone to a simulated journey.
 * Facts stay exactly as they are in futurePaths.js. Any failure returns the journey unchanged.
 */
export async function narrateJourney(detail, careerDoc, profile, answers) {
  const unchanged = { ...detail, narrative: null, aiNarrated: false };
  if (!llmEnabled()) return unchanged;

  const payload = {
    career: { title: careerDoc.title, field: careerDoc.field, demand: careerDoc.data?.demand },
    student: { ...profileFacts(profile), answers },
    reasons: detail.reasons,
    milestones: detail.milestones.map((m) => ({ label: m.label, title: m.title, detail: m.detail })),
  };

  try {
    const prompt = buildPrompt(payload);
    const key = cacheKey('future', prompt);

    let raw = getCached(key);
    if (!raw) {
      raw = await generateJSON(prompt);
      setCached(key, raw);
    }

    const parsed = schema.parse(raw);

    // Any number in the text must already exist in the data. This blocks invented figures.
    const allowed = new Set(JSON.stringify(payload).match(NUMBER) || []);
    const numbersOk = (text) => (text.match(NUMBER) || []).every((n) => allowed.has(n));

    const notes = new Map();
    for (const m of parsed.milestones) {
      if (LABELS.includes(m.label) && numbersOk(m.note)) notes.set(m.label, m.note.trim());
    }

    const summary = numbersOk(parsed.summary) ? parsed.summary.trim() : null;

    return {
      ...detail,
      narrative: summary,
      aiNarrated: notes.size > 0 || Boolean(summary),
      milestones: detail.milestones.map((m) => ({ ...m, note: notes.get(m.label) ?? null })),
    };
  } catch (err) {
    console.warn('Future narrative skipped, using static journey:', err.message);
    return unchanged;
  }
}