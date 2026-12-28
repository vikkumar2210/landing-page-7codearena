import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    topic: { type: String, required: true },
    acceptance: { type: String, required: true },
    xpReward: { type: Number, default: 50 },
    summary: { type: String, required: true },
  },
  { timestamps: true }
);

export const Problem = mongoose.model('Problem', problemSchema);
