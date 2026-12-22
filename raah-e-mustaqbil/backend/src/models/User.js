import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    theme: { type: String, enum: ['light', 'dark', 'system'], default: 'light' },
    notifications: {
      emailUpdates: { type: Boolean, default: true },
      applicationReminders: { type: Boolean, default: true },
      weeklyDigest: { type: Boolean, default: false },
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 120 },
    // select:false keeps the hash and sessions out of normal queries.
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['student', 'admin', 'institution'], default: 'student' },
    settings: { type: settingsSchema, default: () => ({}) },
    refreshTokens: {
      type: [{ _id: false, hash: String, expiresAt: Date }],
      default: [],
      select: false,
    },
  },
  { timestamps: true }
);

/** The shape the frontend expects: { id, email, name, role }. */
userSchema.methods.toPublic = function toPublic() {
  return { id: String(this._id), email: this.email, name: this.name, role: this.role };
};

export const User = mongoose.models.User || mongoose.model('User', userSchema);