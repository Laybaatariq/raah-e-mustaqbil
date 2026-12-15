import mongoose from 'mongoose';

const universityBookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    universityId: { type: String, required: true },
  },
  { timestamps: true }
);

universityBookmarkSchema.index({ user: 1, universityId: 1 }, { unique: true });

export const UniversityBookmark =
  mongoose.models.UniversityBookmark || mongoose.model('UniversityBookmark', universityBookmarkSchema);
