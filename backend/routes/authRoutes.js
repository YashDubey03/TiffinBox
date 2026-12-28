
import express from "express";

import {
  registerUser,
  registerOwner,
  loginUser,
  getMe,
  logoutUser,
} from "../controllers/auth/authController.js";



import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/owner/register", registerOwner);
router.post("/login", loginUser);

// Protected routes
router.get("/me", protect, getMe);
router.post("/logout", protect, logoutUser);

export default router;
