import { Router } from 'express';
import { CareerInterview } from '../models/CareerInterview.js';
import { DecisionJournalEntry } from '../models/DecisionJournalEntry.js';
import { UniversityCriteria } from '../models/UniversityCriteria.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const user = req.user._id;
    const [interviews, decisions, latestSearch] = await Promise.all([
      CareerInterview.find({ user }).sort({ createdAt: -1 }).limit(30).lean(),
      DecisionJournalEntry.find({ user }).sort({ updatedAt: -1 }).limit(50).lean(),
      UniversityCriteria.findOne({ user }).lean(),
    ]);

    const items = [
      ...interviews.map((interview) => {
        const top = interview.recommendations?.[0];
        return {
          id: `career:${interview._id}`,
          type: 'Career',
          title: top?.title || 'Career discovery interview',
          description: `${interview.recommendations?.length || 0} career recommendations saved from your interview.`,
          date: interview.createdAt,
          href: '/career',
        };
      }),
      ...decisions.map((decision) => ({
        id: `decision:${decision._id}`,
        type: 'Decision',
        title: decision.title,
        description: [
          decision.category,
          decision.choice ? `Chose: ${decision.choice}` : '',
        ].filter(Boolean).join(' · '),
        date: decision.updatedAt || decision.createdAt,
        href: '/decision-log',
      })),
    ];

    if (latestSearch?.criteria) {
      const { field, city, sector } = latestSearch.criteria;
      items.push({
        id: `university:${latestSearch._id}`,
        type: 'University',
        title: 'University match search',
        description: [
          field && field !== 'any' ? field : '',
          city && city !== 'any' ? city : '',
          sector && sector !== 'any' ? sector : '',
        ].filter(Boolean).join(' · ') || 'University search criteria updated.',
        date: latestSearch.updatedAt || latestSearch.createdAt,
        href: '/universities',
      });
    }

    items.sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json({ items });
  })
);

export default router;