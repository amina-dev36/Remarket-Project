import express from "express";
import {
  registerUser,
  verifyEmail,
  loginUser,
  resentOtp,
  forgetPassword,
  verifyForgetPassword,
  resetPassword,
  getMe,
} from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Register routes
router.post("/auth/v1/register/web", registerUser);
router.post("/auth/v1/register/mobile", registerUser);

// Verification route
router.post("/auth/verify-email", verifyEmail);
router.post("/auth/resend-otp", resentOtp);
router.post("/auth/forget-password", forgetPassword);
router.post("/auth/verify-forget-password", verifyForgetPassword);
router.post("/auth/reset-password", resetPassword);

// Login
router.post("/auth/login", loginUser);
router.get("/auth/me", protect, getMe);

export default router;
