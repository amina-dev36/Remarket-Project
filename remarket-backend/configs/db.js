import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // 🔥 THIS WAS MISSING

const connectDB = async () => {
  try {
    console.log("Mongo URL:", process.env.MONGODB_URL); // debug

    await mongoose.connect(process.env.MONGODB_URL);

    console.log("✅ Database connected to:", mongoose.connection.name);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
  }
};

export default connectDB;
