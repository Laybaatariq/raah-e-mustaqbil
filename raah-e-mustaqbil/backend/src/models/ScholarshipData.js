import mongoose from 'mongoose';

// One document per scope: 'national' (HEC) or a university id.
const schema = new mongoose.Schema(
  {
    scope: { type: String, required: true, unique: true },
    items: { type: [mongoose.Schema.Types.Mixed], default: [] },
    fetchedAt: Date,
    attemptedAt: Date,
    lastError: String,
  },
  { timestamps: true }
);

export const ScholarshipData = mongoose.models.ScholarshipData || mongoose.model('ScholarshipData', schema);