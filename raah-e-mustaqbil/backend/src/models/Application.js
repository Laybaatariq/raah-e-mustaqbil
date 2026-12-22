import mongoose from 'mongoose';

export const STAGES = ['not_started', 'preparing', 'ready', 'submitted', 'under_review', 'decided'];

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    universityId: { type: String, required: true },
    programName: { type: String, required: true, trim: true, maxlength: 120 },
    stage: { type: String, enum: STAGES, default: 'not_started' },
    checklist: {
      type: [{ label: String, done: { type: Boolean, default: false }, _id: false }],
      default: [],
    },
    notes: { type: String, default: '', maxlength: 500 },
  },
  { timestamps: true }
);

export const Application = mongoose.models.Application || mongoose.model('Application', schema);

