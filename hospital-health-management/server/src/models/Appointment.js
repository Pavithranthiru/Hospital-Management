import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  date: { type: Date, required: true },
  reason: { type: String },
  status: { type: String, enum: ["Scheduled", "Completed"], default: "Scheduled" }
}, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);