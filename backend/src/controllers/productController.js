import { randomUUID } from "node:crypto";
import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHandler.js";

function validateProduct(body) {
  const { title, category, price, oldPrice, image, tag, active } = body;
  if (typeof title !== "string" || !title.trim() || typeof category !== "string" || !category.trim() ||
      typeof image !== "string" || !image.trim() || !Number.isFinite(price) || price < 0 ||
      (oldPrice !== undefined && (!Number.isFinite(oldPrice) || oldPrice < 0)) ||
      (active !== undefined && typeof active !== "boolean")) {
    return "Provide a title, category, image, and valid non-negative prices";
  }
  if (tag !== undefined && typeof tag !== "string") return "Tag must be a string";
  return null;
}

export const listProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ active: true }).sort({ createdAt: 1 });
  res.json({ products });
});

export const listAllProducts = asyncHandler(async (req, res) => {
  res.json({ products: await Product.find().sort({ createdAt: 1 }) });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, active: true });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ product });
});

export const createProduct = asyncHandler(async (req, res) => {
  const error = validateProduct(req.body);
  if (error) return res.status(400).json({ message: error });
  const product = await Product.create({ ...req.body, _id: randomUUID() });
  res.status(201).json({ product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const error = validateProduct(req.body);
  if (error) return res.status(400).json({ message: error });
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product deleted" });
});
