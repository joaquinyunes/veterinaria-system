import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error("Falta MONGO_URI en el archivo .env");

    await mongoose.connect(uri);
    console.log("✅ Conectado a MongoDB (Joaquín)");
  } catch (error) {
    console.error("❌ Error conectando a MongoDB:", error);
  }
};
