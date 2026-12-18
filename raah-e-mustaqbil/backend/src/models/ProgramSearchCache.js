import mongoose from 'mongoose';

const programResultSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    universityId: { type: String, required: true },
    university: { type: String, required: true },
    campus: { type: String, default: null },
    city: { type: String, default: null },
    program: { type: String, required: true },
    degree: { type: String, default: null },
    duration: { type: String, default: null },
    careers: { type: [String], default: [] },
    description: { type: String, default: '' },
    sourceUrl: { type: String, required: true },
    sourceTitle: { type: String, required: true },
  },
  { _id: false }
);

const programSearchCacheSchema = new mongoose.Schema(
  {
    cacheKey: { type: String, required: true, unique: true },
    results: { type: [programResultSchema], default: [] },
    checkedAt: { type: Date, required: true },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true }
);

programSearchCacheSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const ProgramSearchCache =
  mongoose.models.ProgramSearchCache || mongoose.model('ProgramSearchCache', programSearchCacheSchema);
