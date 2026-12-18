import mongoose from 'mongoose';

// The last criteria a student searched with, so University Match opens with their own numbers next time.
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    criteria: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const UniversityCriteria = mongoose.models.UniversityCriteria || mongoose.model('UniversityCriteria', schema);