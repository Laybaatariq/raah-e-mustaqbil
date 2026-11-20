import mongoose from 'mongoose';

const { Schema } = mongoose;
const list = { type: [String], default: [] };

const profileSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    educationLevel: { type: String, trim: true, maxlength: 60 },
    currentStudy: { type: String, trim: true, maxlength: 120 },
    semester: { type: Number, min: 1, max: 12 },
    // The profile form lets students type "3.65" or "84.5%", so this stays flexible.
    cgpa: { type: Schema.Types.Mixed },
    aggregate: { type: Number, min: 0, max: 100 },
    matricMarks: { type: Number, min: 0, max: 1100 },
    interMarks: { type: Number, min: 0, max: 1100 },
    city: { type: String, trim: true, maxlength: 60 },
    preferredCities: list,
    subjects: list,
    interests: list,
    careerGoals: list,
    skills: list,
    strengths: list,
    budget: { type: String, enum: ['low', 'mid', 'high'] },
    entryTest: { type: String, trim: true, maxlength: 60 },
  },
  { timestamps: true }
);

export const StudentProfile =
  mongoose.models.StudentProfile || mongoose.model('StudentProfile', profileSchema);