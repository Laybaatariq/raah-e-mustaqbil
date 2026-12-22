import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    key: { type: String, required: true },
    category: {
      type: String,
      enum: ['learning_update', 'application_reminder', 'weekly_digest'],
      required: true,
    },
    title: { type: String, required: true, maxlength: 120 },
    message: { type: String, required: true, maxlength: 500 },
    link: { type: String, required: true, maxlength: 200 },
    readAt: { type: Date, default: null },
  },
  { timestamps: true }
);

schema.index({ user: 1, key: 1 }, { unique: true });
schema.index({ user: 1, createdAt: -1 });

export const Notification = mongoose.models.Notification || mongoose.model('Notification', schema);
