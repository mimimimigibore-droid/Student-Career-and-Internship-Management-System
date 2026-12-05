import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/User.js";

try {
  if (!process.env.MONGODB_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error("Set MONGODB_URI, ADMIN_EMAIL, and ADMIN_PASSWORD in backend/.env.");
  }
  if (process.env.ADMIN_PASSWORD.length < 12) {
    throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
  }
  await mongoose.connect(process.env.MONGODB_URI);
  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  if (await User.exists({ email })) {
    throw new Error(`An account already exists for ${email}.`);
  }
  await User.create({
    name: process.env.ADMIN_NAME || "Pathway Administrator",
    email,
    password: process.env.ADMIN_PASSWORD,
    role: "admin",
  });
  console.log(`Administrator account created for ${email}.`);
} catch (error) {
  console.error("Unable to create administrator:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
