import express from "express";
import { exec } from "child_process";
import path from "path";

const router = express.Router();

// 📌 Backup API
router.post("/backup", (req, res) => {
  const backupPath = path.join(process.cwd(), "backups", `backup-${Date.now()}`);
  
  // Run mongodump command (make sure MongoDB tools are installed)
  const cmd = `mongodump --uri="mongodb://127.0.0.1:27017/hospitalDB" --out=${backupPath}`;

  exec(cmd, (error, stdout, stderr) => {
    if (error) {
      console.error("Backup error:", error);
      return res.status(500).json({ success: false, message: "Backup failed" });
    }
    res.json({ success: true, message: "Backup completed", path: backupPath });
  });
});

// 📌 Reset DB API (optional)
router.post("/reset", async (req, res) => {
  try {
    // Example: Drop all collections
    const mongoose = req.app.get("mongoose");
    await mongoose.connection.dropDatabase();
    res.json({ success: true, message: "Database reset successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Reset failed" });
  }
});

export default router;
