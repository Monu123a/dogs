const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    console.error(`💡 Make sure MongoDB is running locally, or update MONGO_URI in .env to use MongoDB Atlas.`);
    console.error(`   Atlas free tier: https://www.mongodb.com/atlas/database`);
    // Don't crash the server — let health check still work
  }
};

module.exports = connectDB;
