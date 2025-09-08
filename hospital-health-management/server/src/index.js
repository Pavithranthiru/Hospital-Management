import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import doctorRoutes from "./routes/doctors.js";  // import doctors routes
import patientRoutes from "./routes/patients.js";
import medicineRoutes from "./routes/medicines.js";
import appointmentRoutes from "./routes/appointments.js";
import settingsRoutes from "./routes/settings.js";


// 1️⃣ Initialize app first
const app = express();

app.use(cors());
app.use(express.json());

// 2️⃣ Use routes AFTER app is declared
app.use("/api", authRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/medicines", medicineRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/settings", settingsRoutes);


// 3️⃣ Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/hhms")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

// 4️⃣ Start server
app.listen(5000, () => console.log("Server running on port 5000"));
