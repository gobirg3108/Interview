import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    age: { type: Number, min: 0 },
    sex: { type: String, enum: ["Male", "Female", "Other"] },
    language: [String],
    intro: { type: String },
    phone: { type: String },
    address: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
