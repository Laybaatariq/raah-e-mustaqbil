import { z } from 'zod';
import { Career } from '../models/Career.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { ApiError } from '../utils/ApiError.js';
import { scoreCareer } from './careerScoring.js';
import { generateJSON, llmEnabled } from './llm.js';

const TOP_N = 5; // 1 top + 4 alternatives, as the frontend expects

export const answersSchema = z.object({
  subjects: z.array(z.string().max(60)).max(15).default([]),
  results: z.string().max(60).optional(),
  work: z.string().max(100).optional(),
  outside: z.array(z.string().max(60)).max(15).default([]),
  future: z.string().max(120).optional(),
});

// What we accept back from the LLM. Anything that does not match is discarded.
const explanationSchema = z.object({
  understanding: z.string().max(400).optional(),
  explanations: z
    .array(
      z.object({
        careerId: z.string(),
        why: z.array(z.string().max(220)).min(1).max(4),
        roadmap: z.array(z.string().max(160)).min(1).max(6),
      })
    )
    .max(TOP_N),
});

// Only academic and interest fields go to the LLM. No name, email or city.
const PROFILE_KEYS = [
  'educationLevel', 'currentStudy', 'semester', 'cgpa', 'aggregate',
  'subjects', 'interests', 'skills', 'careerGoals', 'budget',
];

function profileContext(profile) {
  if (!profile) return {};
  return Object.fromEntries(PROFILE_KEYS.filter((k) => profile[k] != null).map((k) => [k, profile[k]]));
}

function buildPrompt(candidates, answers, profile) {
  const payload = {
    student: { answers, profile: profileContext(profile) },
    candidates: candidates.map((c) => ({
      careerId: c.id,
      title: c.title,
      field: c.field,
      score: c.match,
      skills: c.skills,
      subjects: c.subjects,
      demand: c.demand,
      salaryRange: c.salaryRange,
    })),
  };

  return `You are a career counselor for students in Pakistan.

Rules:
- Only discuss the careers listed under "candidates". Do not add other careers.
- Do not invent salaries, statistics, deadlines or university names. Use only the values provided.
- Explain why each career suits this student, using their answers and profile.
- Give a 3 to 6 step roadmap per career: skills and projects to build next.
- Use simple, encouraging English.
- Return ONLY valid JSON in this shape, with no other text:
{"understanding": "one sentence about this student", "explanations": [{"careerId": "...", "why": ["..."], "roadmap": ["..."]}]}

DATA:
${JSON.stringify(payload, null, 2)}`;
}

function fallbackUnderstanding(answers) {
  const subjects = answers.subjects?.slice(0, 3).join(', ');
  if (subjects) return `You enjoy ${subjects}${answers.work ? ` and prefer ${answers.work.toLowerCase()}` : ''}.`;
  return 'Here is a direction based on your answers.';
}

/**
 * @param {object} user   req.user (mongoose doc)
 * @param {object} rawAnswers  already validated by answersSchema
 */
export async function recommendCareers(user, rawAnswers) {
  const answers = answersSchema.parse(rawAnswers ?? {});

  const [careerDocs, profile] = await Promise.all([
    Career.find().lean(),
    StudentProfile.findOne({ user: user._id }).lean(),
  ]);

  if (!careerDocs.length) {
    throw new ApiError(503, 'Career data is not loaded yet. Ask the admin to run the seed script.');
  }

  // 1. Rules decide the ranking. The LLM never changes it.
  const ranked = careerDocs
    .map((doc) => {
      const base = { ...doc.data, id: doc.careerId, title: doc.title, field: doc.field, match: doc.baseMatch };
      const { score, reasons } = scoreCareer(base, answers);
      return { ...base, match: score, reasons };
    })
    .sort((a, b) => b.match - a.match);

  const candidates = ranked.slice(0, TOP_N);

  // 2. The LLM writes the explanations. Any failure just means rule-based text is used.
  const aiByCareer = new Map();
  let understanding = '';

  if (llmEnabled()) {
    try {
      const raw = await generateJSON(buildPrompt(candidates, answers, profile));
      const parsed = explanationSchema.parse(raw);
      const allowed = new Set(candidates.map((c) => c.id));

      for (const item of parsed.explanations) {
        if (allowed.has(item.careerId)) aiByCareer.set(item.careerId, item); // drop any career we did not offer
      }
      understanding = parsed.understanding || '';
    } catch (err) {
      console.warn('AI explanation skipped, using rules:', err.message);
    }
  }

  // 3. Merge: AI text where it is valid, rule-based text otherwise.
  const enriched = candidates.map((c) => {
    const ai = aiByCareer.get(c.id);
    return {
      ...c,
      why: ai?.why ?? (c.reasons.length ? c.reasons : ['It matches several of your answers.']),
      roadmap: ai?.roadmap ?? (c.skills || []).slice(0, 5).map((s) => `Build skill: ${s}`),
      explainedBy: ai ? 'ai' : 'rules',
    };
  });

  return {
    top: enriched[0],
    alternatives: enriched.slice(1),
    understanding: understanding || fallbackUnderstanding(answers),
    generatedAt: new Date().toISOString(),
    source: 'live',
    aiExplained: aiByCareer.size > 0,
  };
}