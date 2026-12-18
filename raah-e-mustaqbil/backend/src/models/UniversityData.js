import mongoose from 'mongoose';

// Values read from a university's official website by the live updater (see utils/universityLive.js).
// Only values that passed the checks are stored, each with the exact text it came from.
const valueWithEvidence = { value: Number, evidence: String, sourceUrl: String };

const schema = new mongoose.Schema(
  {
    universityId: { type: String, required: true, unique: true },
    lastMerit: valueWithEvidence,
    feePerSemester: valueWithEvidence,
    deadline: { value: String, evidence: String, sourceUrl: String }, // ISO date
    testDate: { value: String, evidence: String, sourceUrl: String }, // ISO date of the entry test
    programs: [String],
    weights: { matric: Number, inter: Number, test: Number, evidence: String, sourceUrl: String }, // fractions, add up to 1
    testName: String,
    fetchedAt: Date, // last time at least one value was updated
    attemptedAt: Date, // last time an update was tried
    lastError: String,
  },
  { timestamps: true }
);

export const UniversityData = mongoose.models.UniversityData || mongoose.model('UniversityData', schema);