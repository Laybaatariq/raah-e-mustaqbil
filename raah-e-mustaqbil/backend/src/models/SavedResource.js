import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    resourceType: { type: String, enum: ['Research', 'Job'], required: true },
    referenceId: { type: String, required: true, trim: true, maxlength: 160 },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    subtitle: { type: String, trim: true, maxlength: 240, default: '' },
  },
  { timestamps: true }
);

schema.index({ user: 1, resourceType: 1, referenceId: 1 }, { unique: true });

export const SavedResource =
  mongoose.models.SavedResource || mongoose.model('SavedResource', schema);