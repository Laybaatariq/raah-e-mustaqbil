import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    idea: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

export const SavedIdea = mongoose.models.SavedIdea || mongoose.model('SavedIdea', schema);