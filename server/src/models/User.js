import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['developer', 'admin'], default: 'developer' },
    isPremium: { type: Boolean, default: false },
    premiumPlan: { type: String, enum: ['free', 'pro', 'legend'], default: 'free' },
    xp: { type: Number, default: 120 },
    rank: { type: String, default: 'Rookie Coder' },
    solvedProblems: [{ type: String }],
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
