import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, unique: true }
}, { timestamps: true });

export default mongoose.model("Doctor", doctorSchema);
