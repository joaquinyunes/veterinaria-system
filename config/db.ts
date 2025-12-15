import mongoose from "mongoose";
const mongoDBUri = process.env.MONGO_URI;
if (!mongoDBUri) {
  throw new Error("MONGO_URI is not defined in environment variables");
}

export const connectDB = async () => {
  try {
    await mongoose.connect(mongoDBUri);
    console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }   
}