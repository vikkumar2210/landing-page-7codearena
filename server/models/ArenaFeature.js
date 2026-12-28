const mongoose = require('mongoose');

const arenaFeatureSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    subtitle: {
      type: String,
      required: true,
      trim: true,
    },
    accent: {
      type: String,
      enum: ['blue', 'orange'],
      required: true,
    },
    icon: {
      type: String,
      enum: ['layers', 'trophy', 'code', 'book', 'briefcase', 'users'],
      required: true,
    },
    side: {
      type: String,
      enum: ['left', 'right'],
      required: true,
    },
    order: {
      type: Number,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    highlights: {
      type: [String],
      default: [],
    },
    metrics: {
      label: { type: String, default: '' },
      value: { type: String, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ArenaFeature', arenaFeatureSchema);
