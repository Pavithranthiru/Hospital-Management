import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

// Get all appointments with populated patient & doctor
router.get("/", async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("patient", "name")
      .populate("doctor", "name");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
});

// Create appointment
router.post("/", async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    const populated = await appointment
      .populate("patient", "name")
      .populate("doctor", "name");
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ error: "Failed to create appointment" });
  }
});

// ✅ Mark appointment as completed
router.put("/:id/complete", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "Completed" },
      { new: true }
    )
      .populate("patient", "name")
      .populate("doctor", "name");

    if (!appointment) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    res.json({ message: "Appointment marked as completed", appointment });
  } catch (err) {
    console.error("❌ Error completing appointment:", err);
    res.status(500).json({ error: "Failed to complete appointment" });
  }
});

// Delete appointment
router.delete("/:id", async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: "Appointment deleted" });
  } catch (err) {
    res.status(400).json({ error: "Failed to delete appointment" });
  }
});

export default router;
