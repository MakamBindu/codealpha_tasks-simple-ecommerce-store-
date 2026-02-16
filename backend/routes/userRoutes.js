import express from "express";
import {
  registerUser,
  authUser,
  getUserProfile,
  getUsers,
} from "../controllers/userController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// =============================
// PUBLIC ROUTES
// =============================

// Register new user
// POST /api/users/register
router.post("/register", registerUser);

// Login user
// POST /api/users/login
router.post("/login", authUser);

// =============================
// PRIVATE ROUTES
// =============================

// Get logged-in user profile
// GET /api/users/profile
router.get("/profile", protect, getUserProfile);

// =============================
// ADMIN ROUTES
// =============================

// Get all users (Admin only)
// GET /api/users
router.get("/", protect, admin, getUsers);

export default router;