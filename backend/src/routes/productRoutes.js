import { Router } from "express";
import { createProduct, deleteProduct, getProduct, listAllProducts, listProducts, updateProduct } from "../controllers/productController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();
router.get("/", listProducts);
router.get("/admin", protect, adminOnly, listAllProducts);
router.get("/:id", getProduct);
router.post("/", protect, adminOnly, createProduct);
router.put("/:id", protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);
export default router;
