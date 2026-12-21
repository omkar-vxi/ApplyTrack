import mongoose from 'mongoose';

export async function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) {
    console.error('MONGODB_URI is not configured; database-backed routes are unavailable.');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('MongoDB connected.');
    return true;
  } catch {
    console.error('MongoDB connection failed; the API will remain available without database access.');
    return false;
  }
}

export default connectDB;
