import { Router } from 'express';
import { z } from 'zod';
import { careerQuestions } from '../data/mockCareers.js';
import { validate } from '../middleware/validate.js';
import { Career } from '../models/Career.js';
import { StudentProfile } from '../models/StudentProfile.js';
import { answersSchema, recommendCareers } from '../services/careerRecommender.js';
import { analyzeSkillGap, skillGapSummary } from '../services/skillGap.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

const skillGapQuery = z.object({
  career: z.string().trim().min(1, 'Career is required.').max(60),
});

// GET /api/student/recommendations/career/questions
router.get('/career/questions', (req, res) => {
  res.json({ questions: careerQuestions });
});

// POST /api/student/recommendations/career
router.post(
  '/career',
  validate(answersSchema),
  asyncHandler(async (req, res) => {
    res.json(await recommendCareers(req.user, req.body));
  })
);

// GET /api/student/recommendations/skill-gap?career=software-engineer
router.get(
  '/skill-gap',
  validate(skillGapQuery, 'query'),
  asyncHandler(async (req, res) => {
    const careerDoc = await Career.findOne({ careerId: req.query.career }).lean();
    if (!careerDoc) throw new ApiError(404, 'Career not found.');

    const requirements = careerDoc.data?.skillRequirements || [];
    if (!requirements.length) {
      throw new ApiError(404, 'Skill requirements are not available for this career yet.');
    }

    const profile = await StudentProfile.findOne({ user: req.user._id }).lean();
    const result = analyzeSkillGap(requirements, profile?.skillLevels || []);
    const summary = await skillGapSummary(careerDoc.title, result);

    res.json({
      careerId: careerDoc.careerId,
      title: careerDoc.title,
      match: careerDoc.baseMatch,
      ...result,
      summary,
      generatedAt: new Date().toISOString(),
      source: 'live',
    });
  })
);

export default router;