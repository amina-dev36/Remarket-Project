import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  createOrder,
  markAsRead,
  updateOrderStatus,
  getSellerOrders,
  getBuyerOrderHistory,
} from "../controllers/orderController.js";

const router = express.Router();

// CREATE order
router.post("/orders", protect, createOrder);

// 2. GET seller orders (Handles ?status=pending OR ?status=confirm,reject)
router.get("/orders", protect, getSellerOrders);

// MARK the order as read
router.patch("/orders/:order_id", protect, markAsRead);

// UPDATE the order status
router.patch("/orders/:order_id/status", protect, updateOrderStatus);

// GET order history for buyer
router.get("/orders/history", protect, getBuyerOrderHistory);

export default router;
