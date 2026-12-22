import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { Application, STAGES } from '../models/Application.js';
import { EntryTestData } from '../models/EntryTestData.js';
import { ScholarshipData } from '../models/ScholarshipData.js';
import { UserSelection } from '../models/UserSelection.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ENTRY_TEST_APPROXIMATIONS, ENTRY_TESTS } from '../utils/entryTests.js';
import { UNIVERSITIES, UNIVERSITY_IDS } from '../utils/universityCatalog.js';
import { getUniversities } from '../utils/universityData.js';
import { createLearningUpdate } from '../utils/notifications.js';
import {
  NATIONAL_SCOPE, cooldownLeft, practicalLiveConfigured, refreshEntryTest, refreshScholarshipScope,
} from '../utils/practicalLive.js';

const DEFAULT_CHECKLIST = [
  'Matric and Inter certificates',
  'CNIC or B-Form copy',
  'Entry test result (if the programme needs one)',
  'Passport-size photos',
  'Application fee voucher',
];

const refreshLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user?._id ?? 'anonymous'),
  message: { error: 'You have asked for several refreshes. Please try again later.' },
});

const universityChoice = z.string().refine((v) => UNIVERSITY_IDS.has(v), 'Choose a university from the list.');

const selectionSchema = z.object({ universityId: universityChoice });
const applicationSchema = z.object({
  universityId: universityChoice,
  programName: z.string().trim().min(2, 'Enter the programme name.').max(120),
});
const applicationPatchSchema = z.object({
  stage: z.enum(STAGES).optional(),
  checklist: z.array(z.object({ label: z.string().trim().min(1).max(120), done: z.boolean() })).max(30).optional(),
  notes: z.string().trim().max(500).optional(),
});

const scopeView = (doc) => ({
  items: doc?.items ?? [],
  status: doc?.items?.length ? 'live' : doc?.attemptedAt ? 'not_found' : 'pending',
  fetchedAt: doc?.fetchedAt ?? null,
  attemptedAt: doc?.attemptedAt ?? null,
  lastError: doc?.lastError ?? '',
  cooldownMs: cooldownLeft(doc),
});

const testView = (t, d) => {
  const has = d && ['registrationOpens', 'registrationCloses', 'testDate', 'fee'].some((k) => d[k]?.value != null);
  const approximate = ENTRY_TEST_APPROXIMATIONS[t.key];
  return {
    key: t.key,
    name: t.name,
    usedBy: t.usedBy,
    officialSite: `https://${t.domain}`,
    status: has ? 'live' : d?.attemptedAt ? 'not_found' : 'pending',
    registrationOpens: d?.registrationOpens ?? null,
    registrationCloses: d?.registrationCloses ?? null,
    testDate: d?.testDate ?? null,
    fee: d?.fee ?? null,
    approximate,
    fetchedAt: d?.fetchedAt ?? null,
    attemptedAt: d?.attemptedAt ?? null,
    lastError: d?.lastError ?? '',
    cooldownMs: cooldownLeft(d),
  };
};

const selectedUniversity = async (userId) => {
  const sel = await UserSelection.findOne({ user: userId }).lean();
  return sel ? UNIVERSITIES.find((x) => x.id === sel.universityId) ?? null : null;
};

const router = Router();

/* ── Universities and the student's choice ── */

router.get(
  '/universities',
  (req, res) => {
    res.json({ items: UNIVERSITIES.map((u) => ({ id: u.id, shortName: u.shortName, name: u.name, city: u.city })) });
  }
);

router.get(
  '/selection',
  asyncHandler(async (req, res) => {
    const uni = await selectedUniversity(req.user._id);
    res.json({ universityId: uni?.id ?? null, university: uni ? { id: uni.id, shortName: uni.shortName, name: uni.name } : null });
  })
);

router.put(
  '/selection',
  validate(selectionSchema),
  asyncHandler(async (req, res) => {
    await UserSelection.updateOne(
      { user: req.user._id },
      { $set: { universityId: req.body.universityId }, $setOnInsert: { user: req.user._id } },
      { upsert: true }
    );
    res.json({ universityId: req.body.universityId });
  })
);

/* ── Admission tracker ── */

router.get(
  '/applications',
  asyncHandler(async (req, res) => {
    const [docs, unis] = await Promise.all([
      Application.find({ user: req.user._id }).sort({ createdAt: -1 }).lean(),
      getUniversities(),
    ]);
    const byId = new Map(unis.map((u) => [u.id, u]));

    const items = docs.map((a) => {
      const uni = byId.get(a.universityId);
      const L = uni?.levels?.undergraduate;
      return {
        id: String(a._id),
        universityId: a.universityId,
        university: uni?.shortName ?? a.universityId,
        programName: a.programName,
        stage: a.stage,
        checklist: a.checklist,
        notes: a.notes,
        // Only official values, with the sentence they came from
        deadline: L?.deadline ?? null,
        deadlineSource: L?.evidence?.deadline ?? null,
        testDate: L?.testDate ?? null,
      };
    });

    res.json({ stages: STAGES, items });
  })
);

router.post(
  '/applications',
  validate(applicationSchema),
  asyncHandler(async (req, res) => {
    const doc = await Application.create({
      user: req.user._id,
      universityId: req.body.universityId,
      programName: req.body.programName,
      checklist: DEFAULT_CHECKLIST.map((label) => ({ label, done: false })),
    });
    await createLearningUpdate({
      userId: req.user._id,
      key: `application-added:${doc._id}`,
      title: 'Application added to your tracker',
      message: `${doc.programName} has been added to your admission plan.`,
    });
    res.status(201).json({ id: String(doc._id) });
  })
);

router.patch(
  '/applications/:id',
  validate(applicationPatchSchema),
  asyncHandler(async (req, res) => {
    if (!req.params.id.match(/^[a-f\d]{24}$/i)) throw new ApiError(404, 'Application not found.');
    const previous = await Application.findOne({ _id: req.params.id, user: req.user._id })
      .select('stage')
      .lean();
    if (!previous) throw new ApiError(404, 'Application not found.');
    const updated = await Application.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: req.body },
      { new: true }
    );
    if (!updated) throw new ApiError(404, 'Application not found.');
    if (req.body.stage && previous.stage !== updated.stage) {
      await createLearningUpdate({
        userId: req.user._id,
        key: `application-stage:${updated._id}:${updated.stage}:${updated.updatedAt.getTime()}`,
        title: 'Application progress updated',
        message: `${updated.programName} moved to ${updated.stage.replaceAll('_', ' ')}.`,
      });
    }
    res.json({ ok: true });
  })
);

router.delete(
  '/applications/:id',
  asyncHandler(async (req, res) => {
    if (!req.params.id.match(/^[a-f\d]{24}$/i)) throw new ApiError(404, 'Application not found.');
    await Application.deleteOne({ _id: req.params.id, user: req.user._id });
    res.json({ removed: true });
  })
);

/* ── Scholarships ── */

router.get(
  '/scholarships',
  asyncHandler(async (req, res) => {
    const uni = await selectedUniversity(req.user._id);
    const [national, local] = await Promise.all([
      ScholarshipData.findOne({ scope: NATIONAL_SCOPE }).lean(),
      uni ? ScholarshipData.findOne({ scope: uni.id }).lean() : null,
    ]);
    res.json({
      selected: uni ? { id: uni.id, shortName: uni.shortName, name: uni.name } : null,
      national: scopeView(national),
      university: uni ? scopeView(local) : null,
      liveConfigured: practicalLiveConfigured(),
    });
  })
);

router.post(
  '/scholarships/refresh',
  refreshLimiter,
  asyncHandler(async (req, res) => {
    const uni = await selectedUniversity(req.user._id);
    if (!uni) throw new ApiError(400, 'Select your university first.');

    const [national, local] = await Promise.all([
      ScholarshipData.findOne({ scope: NATIONAL_SCOPE }).lean(),
      ScholarshipData.findOne({ scope: uni.id }).lean(),
    ]);

    const result = {};
    result.national = cooldownLeft(national) > 0
      ? { skipped: true }
      : await refreshScholarshipScope(NATIONAL_SCOPE, 'hec.gov.pk', 'Higher Education Commission Pakistan');
    result.university = cooldownLeft(local) > 0
      ? { skipped: true }
      : await refreshScholarshipScope(uni.id, uni.domain, uni.name);
    res.json(result);
  })
);

/* ── Entry tests ── */

router.get(
  '/entry-tests',
  asyncHandler(async (req, res) => {
    const docs = await EntryTestData.find({ testKey: { $in: ENTRY_TESTS.map((t) => t.key) } }).lean();
    res.json({
      liveConfigured: practicalLiveConfigured(),
      tests: ENTRY_TESTS.map((t) => testView(t, docs.find((d) => d.testKey === t.key))),
    });
  })
);

router.post(
  '/entry-tests/:key/refresh',
  refreshLimiter,
  asyncHandler(async (req, res) => {
    const test = ENTRY_TESTS.find((t) => t.key === req.params.key);
    if (!test) throw new ApiError(404, 'Test not found.');
    const doc = await EntryTestData.findOne({ testKey: test.key }).lean();
    if (cooldownLeft(doc) > 0) return res.json({ skipped: true, reason: 'Checked a few minutes ago.' });
    res.json(await refreshEntryTest(test));
  })
);

export default router;