import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { CareerInterview } from '../models/CareerInterview.js';
import { SavedCareer } from '../models/SavedCareer.js';
import { SavedProgram } from '../models/SavedProgram.js';
import { SavedResource } from '../models/SavedResource.js';
import { SavedUniversity } from '../models/SavedUniversity.js';
import { CAREERS } from '../utils/careerCatalog.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getUniversities } from '../utils/universityData.js';

const router = Router();

const resourceSchema = z.object({
  type: z.enum(['Research', 'Job']),
  referenceId: z.string().trim().min(1).max(160),
  title: z.string().trim().min(1).max(160),
  subtitle: z.string().trim().max(240).default(''),
});

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const user = req.user._id;
    const [careerDocs, universityDocs, programDocs, resourceDocs, universities] =
      await Promise.all([
        SavedCareer.find({ user }).sort({ createdAt: -1 }).lean(),
        SavedUniversity.find({ user }).sort({ createdAt: -1 }).lean(),
        SavedProgram.find({ user }).sort({ createdAt: -1 }).lean(),
        SavedResource.find({ user }).sort({ createdAt: -1 }).lean(),
        getUniversities(),
      ]);

    const careerById = new Map(CAREERS.map((career) => [career.id, career]));
    const universityById = new Map(universities.map((university) => [university.id, university]));

    const items = [
      ...careerDocs.map((doc) => {
        const career = careerById.get(doc.careerId);
        if (!career) return null;
        return {
          type: 'Career',
          resourceType: 'career',
          id: doc.careerId,
          title: career.title,
          subtitle: career.category || 'Career pathway',
          createdAt: doc.createdAt,
        };
      }),
      ...universityDocs.map((doc) => {
        const university = universityById.get(doc.universityId);
        return {
          type: 'University',
          resourceType: 'university',
          id: doc.universityId,
          title: university?.shortName || university?.name || doc.universityId,
          subtitle: university
            ? `${university.city} · ${university.sector}`
            : 'University',
          createdAt: doc.createdAt,
        };
      }),
      ...programDocs.map((doc) => ({
        type: 'University',
        resourceType: 'program',
        id: doc.programId,
        title: doc.program,
        subtitle: [doc.university, doc.city].filter(Boolean).join(' · '),
        createdAt: doc.createdAt,
      })),
      ...resourceDocs.map((doc) => ({
        type: doc.resourceType,
        resourceType: doc.resourceType.toLowerCase(),
        id: doc.referenceId,
        title: doc.title,
        subtitle: doc.subtitle,
        createdAt: doc.createdAt,
      })),
    ];

    items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json({ items: items.filter(Boolean) });
  })
);

router.post(
  '/resources',
  validate(resourceSchema),
  asyncHandler(async (req, res) => {
    const { type, referenceId, title, subtitle } = req.body;
    const doc = await SavedResource.findOneAndUpdate(
      { user: req.user._id, resourceType: type, referenceId },
      {
        $set: { title, subtitle },
        $setOnInsert: { user: req.user._id, resourceType: type, referenceId },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    res.status(201).json({
      item: {
        type: doc.resourceType,
        resourceType: doc.resourceType.toLowerCase(),
        id: doc.referenceId,
        title: doc.title,
        subtitle: doc.subtitle,
        createdAt: doc.createdAt,
      },
    });
  })
);

router.delete(
  '/:type/:id',
  asyncHandler(async (req, res) => {
    const { type, id } = req.params;
    const user = req.user._id;
    let result;

    if (type === 'career') {
      result = await SavedCareer.deleteOne({ user, careerId: id });
    } else if (type === 'university') {
      result = await SavedUniversity.deleteOne({ user, universityId: id });
    } else if (type === 'program') {
      result = await SavedProgram.deleteOne({ user, programId: id });
    } else if (type === 'research' || type === 'job') {
      const resourceType = type === 'research' ? 'Research' : 'Job';
      result = await SavedResource.deleteOne({ user, resourceType, referenceId: id });
    } else {
      throw new ApiError(400, 'Unknown saved-item type.');
    }

    if (!result.deletedCount) throw new ApiError(404, 'Saved item not found.');
    res.json({ deleted: true });
  })
);

export default router;
await saveResource({
  type: 'Research',
  referenceId: project.id,
  title: project.title,
  subtitle: project.category,
});