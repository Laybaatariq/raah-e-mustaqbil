import mongoose from 'mongoose';

const { Schema } = mongoose;

const decisionJournalEntrySchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    category: {
      type: String,
      required: true,
      enum: ['Career', 'University', 'Financial', 'Personal'],
    },
    choice: { type: String, required: true, trim: true, maxlength: 100 },
    alternatives: {
      type: [{ type: String, trim: true, maxlength: 80 }],
      default: [],
    },
    reasoning: { type: String, required: true, trim: true, maxlength: 1200 },
    expectedOutcome: { type: String, required: true, trim: true, maxlength: 800 },
    reviewDate: { type: Date, default: null },
    reviewNotes: { type: String, trim: true, maxlength: 800, default: '' },
  },
  { timestamps: true }
);

decisionJournalEntrySchema.index({ user: 1, createdAt: -1 });

export const DecisionJournalEntry =
  mongoose.models.DecisionJournalEntry ||
  mongoose.model('DecisionJournalEntry', decisionJournalEntrySchema);