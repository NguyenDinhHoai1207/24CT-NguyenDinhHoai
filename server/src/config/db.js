import mongoose from 'mongoose';

let isConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_editable_app';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    isConnected = true;
    console.log(`[MongoDB] Connected successfully to: ${conn.connection.host}`);
    return true;
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB Notice] Could not connect to MongoDB server: ${error.message}`);
    console.log(`[Storage Mode] Running in Hybrid Fallback Mode (Local File Store: server/data/fallback_layouts.json). All data will be saved and persisted seamlessly!`);
    return false;
  }
};

export const getDBStatus = () => isConnected;
