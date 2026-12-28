import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    role: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, required: true },
    type: { type: String, default: 'Full-Time' },
    salary: { type: String, required: true },
    skills: [{ type: String }],
    postedAgo: { type: String, default: '2d ago' },
  },
  { timestamps: true }
);

export const Job = mongoose.model('Job', jobSchema);
