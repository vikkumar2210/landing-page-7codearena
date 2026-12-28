import mongoose from 'mongoose';

const battleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    mode: { type: String, enum: ['1v1 Blitz', 'Arena Royale', 'Weekly Contest', 'Team Hack'], required: true },
    status: { type: String, enum: ['Live', 'Upcoming', 'Finished'], default: 'Upcoming' },
    participants: { type: Number, default: 0 },
    prizePool: { type: String, default: '500 XP + Badge' },
    startsIn: { type: String, required: true },
  },
  { timestamps: true }
);

export const Battle = mongoose.model('Battle', battleSchema);
