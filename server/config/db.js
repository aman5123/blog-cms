import mongoose from 'mongoose';
import dns from 'dns';

// Fix Node.js Windows DNS SRV lookup issue for mongodb+srv://
try {
  dns.setDefaultResultOrder('ipv4first');
} catch (e) {}

export let isInMemoryFallback = false;

export const connectDB = async () => {
  const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cms_blog';
  mongoose.set('strictQuery', false);

  try {
    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`✅ MongoDB Connected Successfully: ${conn.connection.host}`);
    isInMemoryFallback = false;
    return true;
  } catch (error) {
    console.warn(`⚠️ MongoDB Connection attempt warning: ${error.message}`);
    // Retry with public DNS servers for Windows SRV resolution
    try {
      dns.setServers(['8.8.8.8', '1.1.1.1']);
      const connRetry = await mongoose.connect(connStr, {
        serverSelectionTimeoutMS: 10000,
      });
      console.log(`✅ MongoDB Connected via DNS Fallback: ${connRetry.connection.host}`);
      isInMemoryFallback = false;
      return true;
    } catch (retryError) {
      console.warn(`⚠️ Could not connect to MongoDB database (${retryError.message}). Activating In-Memory Fallback...`);
      isInMemoryFallback = true;
      return false;
    }
  }
};
