import { Router } from 'express';
import { CareerInterview } from '../models/CareerInterview.js';
import { SavedUniversity } from '../models/SavedUniversity.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { CAREERS, SUBJECT_LABELS } from '../utils/careerCatalog.js';
import { getUniversities } from '../utils/universityData.js';

const router = Router();
const careerById = new Map(CAREERS.map((career) => [career.id, career]));

function formatMonth(value) {
  return new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(value);
}

function interviewReports(doc) {
  const reports = [];
  const recommendations = doc.recommendations || [];
  const answers = doc.answers || {};
  const date = doc.createdAt || new Date();
  const dateText = formatMonth(date);
  const matches = recommendations.map((item, index) => {
    const career = careerById.get(item.careerId);
    const title = item.title || career?.title || 'Career option';
    const score = Number.isFinite(item.score) ? ` — score ${item.score}` : '';
    return `${index + 1}. ${title}${score}${item.summary ? `\n${item.summary}` : ''}`;
  });

  if (matches.length) {
    reports.push({
      id: `career:${doc._id}`,
      category: 'Career discovery',
      title: `Career Discovery Report — ${dateText}`,
      summary: `${matches.length} career match${matches.length === 1 ? '' : 'es'} from your interview.`,
      createdAt: date,
      sections: [{ heading: 'Career matches', body: matches.join('\n\n') }],
    });

    const pathways = recommendations.slice(0, 3).map((item, index) => {
      const career = careerById.get(item.careerId);
      const title = item.title || career?.title || 'Career option';
      return `${index + 1}. ${title}${career?.description ? `\n${career.description}` : ''}`;
    });

    reports.push({
      id: `pathway:${doc._id}`,
      category: 'Future pathway',
      title: `Pathway Comparison — ${dateText}`,
      summary: 'A comparison of your leading career routes.',
      createdAt: date,
      sections: [{ heading: 'Routes to explore', body: pathways.join('\n\n') }],
    });
  }

  const strongSubjects = (answers.strongSubjects || [])
    .map((key) => SUBJECT_LABELS[key] || key);
  const weakSubjects = (answers.weakSubjects || [])
    .map((key) => SUBJECT_LABELS[key] || key);

  if (strongSubjects.length || weakSubjects.length) {
    reports.push({
      id: `skills:${doc._id}`,
      category: 'Skill assessment',
      title: `Skill Gap Assessment — ${dateText}`,
      summary: 'A reflection of the strengths and development areas you reported in your interview.',
      createdAt: date,
      sections: [
        {
          heading: 'Self-reported strengths',
          body: strongSubjects.length ? strongSubjects.join(', ') : 'No strong subjects were selected.',
        },
        {
          heading: 'Areas to develop',
          body: weakSubjects.length ? weakSubjects.join(', ') : 'No weak subjects were selected.',
        },
      ],
    });
  }

  return reports;
}

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const [interviews, savedUniversities, universities] = await Promise.all([
      CareerInterview.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(10).lean(),
      SavedUniversity.find({ user: req.user._id }).sort({ createdAt: -1 }).lean(),
      getUniversities(),
    ]);

    const reports = interviews.flatMap(interviewReports);

    if (savedUniversities.length >= 2) {
      const universityById = new Map(universities.map((item) => [item.id, item]));
      const comparisons = savedUniversities
        .map((saved) => universityById.get(saved.universityId))
        .filter(Boolean);

      if (comparisons.length >= 2) {
        reports.push({
          id: `universities:${savedUniversities.map((item) => item.universityId).join(',')}`,
          category: 'University comparison',
          title: `University Comparison — ${comparisons.slice(0, 3).map((item) => item.shortName).join(', ')}`,
          summary: 'A comparison of universities you have saved.',
          createdAt: savedUniversities[0].createdAt || new Date(),
          sections: [{
            heading: 'Saved universities',
            body: comparisons.slice(0, 10).map((item) =>
              `${item.shortName || item.name}\n${item.city} · ${item.sector} · Closing merit ${item.lastMerit}%`
            ).join('\n\n'),
          }],
        });
      }
    }

    reports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ items: reports });
  })
);

export default router;