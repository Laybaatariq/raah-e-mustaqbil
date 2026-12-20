import mongoose from 'mongoose';

// A web link the student saved (an article, a university page, a scholarship page...).
const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    url: { type: String, required: true, trim: true, maxlength: 500 },
    note: { type: String, default: '', trim: true, maxlength: 500 },
    source: { type: String, default: '', trim: true, maxlength: 80 },
  },
  { timestamps: true }
);

// The same link can be saved only once per student.
schema.index({ user: 1, url: 1 }, { unique: true });

export const SavedResource = mongoose.models.SavedResource || mongoose.model('SavedResource', schema);