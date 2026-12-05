import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

const userResponse = (user) => ({ id: user.id, name: user.name, email: user.email, role: user.role });
const createSession = (user) => ({
  token: jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }),
  user: userResponse(user),
});
const normalizeEmail = (email) => email.trim().toLowerCase();

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (
    typeof name !== "string" || name.trim().length < 2 || name.length > 100 ||
    typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof password !== "string" || password.length < 8 || password.length > 128
  ) {
    return res.status(400).json({ message: "Enter a name, valid email, and password with at least 8 characters" });
  }
  const normalizedEmail = normalizeEmail(email);
  if (await User.exists({ email: normalizedEmail })) return res.status(409).json({ message: "An account with this email already exists" });

  const user = await User.create({ name: name.trim(), email: normalizedEmail, password: await bcrypt.hash(password, 12) });
  res.status(201).json(createSession(user));
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string") return res.status(400).json({ message: "Email and password are required" });
  const user = await User.findOne({ email: normalizeEmail(email) }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Email or password is incorrect" });
  res.json(createSession(user));
});

export const me = (req, res) => res.json({ user: userResponse(req.user) });
