import "dotenv/config";
import mongoose from "mongoose";
import Product from "../models/Product.js";

if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI before seeding products");

const products = [
  { _id: "1", title: "Women Floral Maxi Dress", category: "Women", price: 715, oldPrice: 1299, image: "/src/assets/girl.webp", tag: "Bestseller" },
  { _id: "2", title: "Men Slim Fit Shirt", category: "Men", price: 280, oldPrice: 699, image: "/src/assets/images%20(18).jpg", tag: "Popular" },
  { _id: "3", title: "Women Regular Fit Jacket", category: "Women", price: 520, oldPrice: 1299, image: "/src/assets/images%20(14).jpg" },
  { _id: "4", title: "Men Casual Sneakers", category: "Men", price: 630, oldPrice: 1799, image: "/src/assets/15334_tan.webp" },
  { _id: "5", title: "Men Formal Shirt", category: "Men", price: 899, oldPrice: 2999, image: "/src/assets/boy-jacket.jpg" },
  { _id: "6", title: "UV Protection Sunglasses", category: "Accessories", price: 420, oldPrice: 999, image: "/src/assets/chashma.jpg" },
  { _id: "7", title: "Everyday Smart Watch", category: "Accessories", price: 1199, oldPrice: 1999, image: "/src/assets/watch.webp", tag: "Trending" },
  { _id: "8", title: "Premium Leather Jacket", category: "Women", price: 2399, oldPrice: 3999, image: "/src/assets/girls-jac.jpg" },
  { _id: "9", title: "Kids Everyday Dress", category: "Kids", price: 630, oldPrice: 1799, image: "/src/assets/images%20(5).jpg" },
  { _id: "10", title: "Everyday Fashion Backpack", category: "Accessories", price: 840, oldPrice: 1800, image: "/src/assets/shopping%20(2).webp" },
];

await mongoose.connect(process.env.MONGODB_URI);
await Promise.all(products.map((product) => Product.updateOne({ _id: product._id }, { $setOnInsert: product }, { upsert: true })));
await mongoose.disconnect();
console.log(`Seeded ${products.length} catalog products (existing products left unchanged)`);
