import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    universityId: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

// A student can save a given university only once.
schema.index({ user: 1, universityId: 1 }, { unique: true });

export const SavedUniversity = mongoose.models.SavedUniversity || mongoose.model('SavedUniversity', schema);