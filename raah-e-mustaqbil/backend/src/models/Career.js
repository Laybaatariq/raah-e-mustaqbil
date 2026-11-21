import mongoose from 'mongoose';

const careerSchema = new mongoose.Schema(
  {
    careerId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    field: { type: String, required: true },
    baseMatch: { type: Number, default: 60 },
    // Everything else about the career (skills, subjects, demand, salary, universities...)
    data: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { timestamps: true }
);

export const Career = mongoose.models.Career || mongoose.model('Career', careerSchema);