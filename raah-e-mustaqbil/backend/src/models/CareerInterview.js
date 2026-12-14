import mongoose from 'mongoose';

const { Schema } = mongoose;

const careerInterviewSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    answers: { type: Schema.Types.Mixed, required: true },
    recommendations: { type: [Schema.Types.Mixed], required: true, default: [] },
  },
  { timestamps: true }
);

careerInterviewSchema.index({ user: 1, createdAt: -1 });

export const CareerInterview =
  mongoose.models.CareerInterview || mongoose.model('CareerInterview', careerInterviewSchema);
