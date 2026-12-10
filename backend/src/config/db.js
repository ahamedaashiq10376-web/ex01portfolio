import mongoose from 'mongoose';
import { env } from './env.js';

/**
 * Establishes and monitors the Mongoose connection to MongoDB Atlas
 * targeting the `aashiq_portfolio` database.
 */
export const connectDatabase = async () => {
  if (!env.mongodbUri) {
    console.warn(
      '[MongoDB] MONGODB_URI is not set in backend/.env. Server started without database connection.'
    );
    return false;
  }

  try {
    await mongoose.connect(env.mongodbUri, {
      dbName: env.mongodbDbName,
      serverSelectionTimeoutMS: 10000,
    });

    console.log(`[MongoDB] Connected to database "${mongoose.connection.name}"`);
    return true;
  } catch (error) {
    console.error('[MongoDB] Connection failed:', error.message);
    return false;
  }
};

export const isDatabaseConnected = () => mongoose.connection.readyState === 1;

export const disconnectDatabase = async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
};
