import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    universityId: { type: String, required: true },
  },
  { timestamps: true }
);

export const UserSelection = mongoose.models.UserSelection || mongoose.model('UserSelection', schema);