import express from "express";
import {
  addOrderItems,
  getMyOrders,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getAllOrders,
  createRazorpayOrder,
} from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// =======================
// CREATE RAZORPAY ORDER
// =======================
router.post(
  "/create-razorpay-order",
  protect,
  createRazorpayOrder
);

// =======================
// CREATE NEW ORDER
// =======================
router.post("/", protect, addOrderItems);

// =======================
// GET USER ORDERS
// =======================
router.get("/myorders", protect, getMyOrders);

// =======================
// ADMIN: GET ALL ORDERS
// =======================
router.get("/", protect, admin, getAllOrders);

// =======================
// GET SINGLE ORDER
// =======================
router.get("/:id", protect, getOrderById);

// =======================
// UPDATE ORDER TO PAID
// =======================
router.put("/:id/pay", protect, updateOrderToPaid);

// =======================
// ADMIN: MARK DELIVERED
// =======================
router.put("/:id/deliver", protect, admin, updateOrderToDelivered);

export default router;