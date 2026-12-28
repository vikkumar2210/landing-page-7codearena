require('dotenv').config();
const mongoose = require('mongoose');
const ArenaFeature = require('./models/ArenaFeature');
const { DEFAULT_FEATURES } = require('./data/defaults');

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/7codearena';
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB:', uri);

    for (const item of DEFAULT_FEATURES) {
      await ArenaFeature.findOneAndUpdate(
        { slug: item.slug },
        item,
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    console.log(`Seeded ${DEFAULT_FEATURES.length} 7CodeArena features.`);
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
