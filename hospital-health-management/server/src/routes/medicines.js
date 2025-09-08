import express from "express";
import Medicine from "../models/Medicine.js"; // Make sure this model exists

const router = express.Router();

// GET all medicines
router.get("/", async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch medicines" });
  }
});

// GET single medicine by ID
router.get("/:id", async (req, res) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) return res.status(404).json({ error: "Medicine not found" });
    res.json(medicine);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch medicine" });
  }
});

// POST new medicine
router.post("/", async (req, res) => {
  const { name, stock } = req.body;
  try {
    const newMedicine = await Medicine.create({ name, stock });
    res.status(201).json(newMedicine);
  } catch (err) {
    res.status(500).json({ error: "Failed to add medicine" });
  }
});

// PUT update medicine
router.put("/:id", async (req, res) => {
  try {
    const updatedMedicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedMedicine) return res.status(404).json({ error: "Medicine not found" });
    res.json(updatedMedicine);
  } catch (err) {
    res.status(500).json({ error: "Failed to update medicine" });
  }
});

// DELETE medicine
router.delete("/:id", async (req, res) => {
  try {
    const deletedMedicine = await Medicine.findByIdAndDelete(req.params.id);
    if (!deletedMedicine) return res.status(404).json({ error: "Medicine not found" });
    res.json({ message: "Medicine deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete medicine" });
  }
});

export default router;
