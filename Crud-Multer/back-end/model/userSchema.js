import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    age: { type: Number },
    sex: { type: String },
    language: [String],
    phone: { type: Number, trim: true },
    address: { type: String },
    intro: { type: String },
    image: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
