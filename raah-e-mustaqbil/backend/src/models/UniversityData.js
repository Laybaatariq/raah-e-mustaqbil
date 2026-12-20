import mongoose from 'mongoose';

// Values read from a university's official website by the live updater, kept separately for each study level.
// Only values that passed the checks are stored, each with the exact text it came from.
const numberValue = { value: Number, evidence: String, sourceUrl: String };
const textValue = { value: String, evidence: String, sourceUrl: String }; // dates as ISO strings

const levelSchema = new mongoose.Schema(
  {
    lastMerit: numberValue,
    feePerSemester: numberValue,
    deadline: textValue,
    testDate: textValue,
    // Fractions that add up to 1. Undergraduate uses matric + inter + test; postgraduate uses degree + test.
    weights: { matric: Number, inter: Number, degree: Number, test: Number, evidence: String, sourceUrl: String },
    testName: String,
    programs: [String],
    fetchedAt: Date, // last time at least one value was confirmed
    attemptedAt: Date, // last time an update was tried
    lastError: String,
  },
  { _id: false }
);

const schema = new mongoose.Schema(
  {
    universityId: { type: String, required: true, unique: true },
    levels: { undergraduate: levelSchema, postgraduate: levelSchema },
  },
  { timestamps: true }
);

export const UniversityData = mongoose.models.UniversityData || mongoose.model('UniversityData', schema);