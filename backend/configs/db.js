import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); 
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Database connection error:", error);
    // process.exit(1); // Commented out to allow server to start without DB
  }
};

export default connectDB;