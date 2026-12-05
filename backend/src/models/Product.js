import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

const productSchema = new mongoose.Schema({
  _id: { type: String, default: randomUUID },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  category: { type: String, required: true, trim: true, maxlength: 60 },
  price: { type: Number, required: true, min: 0 },
  oldPrice: { type: Number, min: 0 },
  image: { type: String, required: true, trim: true },
  tag: { type: String, trim: true, maxlength: 40 },
  active: { type: Boolean, default: true },
}, { timestamps: true, _id: false });

productSchema.set("id", false);

export default mongoose.model("Product", productSchema);
