import mongoose from 'mongoose';

const { Schema } = mongoose;

const savedCareerSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    careerId: { type: String, required: true },
  },
  { timestamps: true }
);

savedCareerSchema.index({ user: 1, careerId: 1 }, { unique: true });

export const SavedCareer =
  mongoose.models.SavedCareer || mongoose.model('SavedCareer', savedCareerSchema);
