import mongoose from 'mongoose';

const savedProgramSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    programId: { type: String, required: true },
    universityId: { type: String, required: true },
    university: { type: String, required: true },
    campus: { type: String, default: null },
    city: { type: String, default: null },
    program: { type: String, required: true },
    degree: { type: String, default: null },
    duration: { type: String, default: null },
    careers: { type: [String], default: [] },
    description: { type: String, default: '' },
    sourceUrl: { type: String, required: true },
    sourceTitle: { type: String, required: true },
  },
  { timestamps: true }
);

savedProgramSchema.index({ user: 1, programId: 1 }, { unique: true });

export const SavedProgram =
  mongoose.models.SavedProgram || mongoose.model('SavedProgram', savedProgramSchema);
