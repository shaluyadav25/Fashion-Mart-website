import Order from "../models/Order.js";
import Product from "../models/Product.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createOrder = asyncHandler(async (req, res) => {
  const { items, shipping } = req.body;
  if (!Array.isArray(items) || items.length < 1 || items.length > 50) return res.status(400).json({ message: "Your cart is empty or invalid" });
  const shippingFields = ["name", "phone", "address", "city", "state", "postalCode"];
  if (!shipping || !shippingFields.every((key) => typeof shipping[key] === "string" && shipping[key].trim() && shipping[key].length <= 200)) {
    return res.status(400).json({ message: "Complete all delivery address fields" });
  }
  const quantities = new Map();
  for (const item of items) {
    if (typeof item?.productId !== "string" && typeof item?.productId !== "number") return res.status(400).json({ message: "Invalid product in cart" });
    if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) return res.status(400).json({ message: "Each quantity must be between 1 and 99" });
    const id = String(item.productId);
    quantities.set(id, (quantities.get(id) || 0) + item.quantity);
    if (quantities.get(id) > 99) return res.status(400).json({ message: "Each quantity must be between 1 and 99" });
  }

  const products = await Product.find({ _id: { $in: [...quantities.keys()] }, active: true });
  if (products.length !== quantities.size) return res.status(400).json({ message: "One or more products are unavailable" });
  const orderItems = products.map((product) => ({
    product: product._id,
    title: product.title,
    image: product.image,
    price: product.price,
    quantity: quantities.get(product._id),
  }));
  const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (!Number.isSafeInteger(Math.round(total * 100)) || total <= 0) return res.status(400).json({ message: "Invalid order total" });

  const order = await Order.create({
    user: req.user.id,
    items: orderItems,
    total,
    shipping: Object.fromEntries(shippingFields.map((key) => [key, shipping[key].trim()])),
    paymentMethod: "cod",
  });
  res.status(201).json({ orderId: order.id });
});

export const myOrders = asyncHandler(async (req, res) => {
  res.json({ orders: await Order.find({ user: req.user.id }).sort({ createdAt: -1 }) });
});

export const allOrders = asyncHandler(async (req, res) => {
  res.json({ orders: await Order.find().populate("user", "name email").sort({ createdAt: -1 }) });
});

export const updateOrder = asyncHandler(async (req, res) => {
  const allowedStatuses = ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled"];
  const allowedPaymentStatuses = ["pending", "paid"];
  if ((!req.body.status && !req.body.paymentStatus) ||
      (req.body.status && !allowedStatuses.includes(req.body.status)) ||
      (req.body.paymentStatus && !allowedPaymentStatuses.includes(req.body.paymentStatus))) {
    return res.status(400).json({ message: "Invalid order or payment status" });
  }
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  const status = req.body.status || order.status;
  const paymentStatus = req.body.paymentStatus || order.paymentStatus;
  if (order.paymentStatus === "paid" && paymentStatus !== "paid") return res.status(409).json({ message: "Collected COD payment status cannot be reverted" });
  if (paymentStatus === "paid" && status !== "delivered") return res.status(409).json({ message: "COD can only be marked paid after delivery" });
  if (status === "cancelled" && paymentStatus === "paid") return res.status(409).json({ message: "A collected COD order cannot be cancelled" });
  order.status = status;
  order.paymentStatus = paymentStatus;
  await order.save();
  res.json({ order });
});

export const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (order.paymentStatus === "paid") return res.status(409).json({ message: "Collected order history cannot be deleted" });
  await order.deleteOne();
  res.json({ message: "Pending order deleted" });
});
