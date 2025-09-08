import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  phone: { type: String, required: true },
  address: { type: String },
  history: { type: String }
}, { timestamps: true });

export default mongoose.model("Patient", patientSchema);
