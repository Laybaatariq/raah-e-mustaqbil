import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 160 },
    scope: { type: String, enum: ['fyp', 'thesis'], required: true },
    chapters: {
      type: [
        {
          name: { type: String, required: true, maxlength: 80 },
          status: { type: String, enum: ['todo', 'doing', 'done'], default: 'todo' },
          _id: false,
        },
      ],
      default: [],
    },
    notes: { type: String, default: '', maxlength: 1000 },
  },
  { timestamps: true }
);

export const ThesisProject = mongoose.models.ThesisProject || mongoose.model('ThesisProject', schema);