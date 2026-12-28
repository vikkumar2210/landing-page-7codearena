import mongoose from 'mongoose';

let mongoConnected = false;

export const isMongoConnected = () => mongoConnected;

export const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/7codearena';
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    mongoConnected = true;
    console.log(`[MongoDB] Connected: ${mongoose.connection.host}/${mongoose.connection.name}`);
    return true;
  } catch (err) {
    mongoConnected = false;
    console.warn(`[MongoDB] Unavailable (${err.message}). Running with in-memory fallback store.`);
    console.warn('[MongoDB] To persist data in MongoDB, start mongod or set MONGO_URI in server/.env');
    return false;
  }
};
