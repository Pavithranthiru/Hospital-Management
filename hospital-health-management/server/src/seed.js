import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";

dotenv.config();
const URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/hhms";

(async () => {
  await connectDB(URI);

  const adminEmail = "admin@example.com";
  const exists = await User.findOne({ email: adminEmail });

  if (!exists) {
    const passwordHash = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "Admin",
      email: adminEmail,
      passwordHash,
      role: "admin",
    });
    console.log("✅ Admin user created:", adminEmail, "password: Admin@123");
  } else {
    console.log("ℹ️ Admin already exists:", adminEmail);
  }

  process.exit(0);
})();
