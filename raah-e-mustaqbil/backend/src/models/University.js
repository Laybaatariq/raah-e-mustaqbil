import mongoose from 'mongoose';

const universitySchema = new mongoose.Schema(
  {
    uniId: { type: String, required: true, unique: true },
    shortName: String,
    name: String,
    city: String,
    province: String,
    type: String,
    field: String,
    tier: String,
    fee: String,
    feeAmount: { type: Number, default: 0 },
    blurb: String,
    baseMatch: { type: Number, default: 70 },
    aggregate: Number,
    previousMerit: Number,
    deadline: String,
    programs: { type: [String], default: [] },
    entryTests: { type: [String], default: [] },
    highlights: { type: [String], default: [] },
    requirements: { type: [String], default: [] },
    admissionTimeline: { type: mongoose.Schema.Types.Mixed, default: [] },
  },
  { timestamps: true }
);

export const University =
  mongoose.models.University || mongoose.model('University', universitySchema);