import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getUniversities } from '../utils/universityData.js';
import { buildPrograms, filterPrograms, programOptions } from '../utils/programs.js';

const router = Router();

router.get('/options', (req, res) => res.json(programOptions()));

// GET /api/programs?career=&city=&q=&universities=&field=&sector=
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const all = buildPrograms(await getUniversities());
    const items = filterPrograms(all, req.query);
    res.json({ total: all.length, count: items.length, items });
  })
);

export default router;