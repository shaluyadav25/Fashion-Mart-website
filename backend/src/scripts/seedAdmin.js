import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/User.js";

if (!process.env.MONGODB_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD || !process.env.JWT_SECRET) {
  throw new Error("Set MONGODB_URI, JWT_SECRET, ADMIN_EMAIL, and ADMIN_PASSWORD before seeding the admin");
}
if (process.env.ADMIN_PASSWORD.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters");

await mongoose.connect(process.env.MONGODB_URI);
const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
await User.updateOne(
  { email },
  { $set: { name: process.env.ADMIN_NAME || "Fashion Mart Admin", password, role: "admin" }, $setOnInsert: { email } },
  { upsert: true },
);
await mongoose.disconnect();
console.log(`Admin account ready for ${email}`);
