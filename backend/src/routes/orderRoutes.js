import { Router } from "express";
import { allOrders, createOrder, deleteOrder, myOrders, updateOrder } from "../controllers/orderController.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);
router.post("/", createOrder);
router.get("/mine", myOrders);
router.get("/", adminOnly, allOrders);
router.patch("/:id", adminOnly, updateOrder);
router.delete("/:id", adminOnly, deleteOrder);
export default router;
