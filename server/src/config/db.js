import mongoose from 'mongoose';

const DEFAULT_MONGO_URI = 'mongodb://127.0.0.1:27017/alumnet';

export const connectDb = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || DEFAULT_MONGO_URI;

    if (!process.env.MONGO_URI) {
      console.warn(
        `MONGO_URI is not set. Falling back to default local URI: ${DEFAULT_MONGO_URI}`
      );
    }

    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  }
};
