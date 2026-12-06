import mongoose, { Schema } from "mongoose";

const User = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["client", "admin"], default: "client" },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", User);
