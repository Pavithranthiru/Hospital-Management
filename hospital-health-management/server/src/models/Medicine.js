import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
  },
}, { timestamps: true });

const Medicine = mongoose.model("Medicine", medicineSchema);

export default Medicine;
