import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    track: { type: String, required: true },
    level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
    lessons: { type: Number, required: true },
    duration: { type: String, required: true },
    enrolled: { type: Number, default: 0 },
    premium: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Course = mongoose.model('Course', courseSchema);
