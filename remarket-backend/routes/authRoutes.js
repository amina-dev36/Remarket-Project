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
  registerMobileUser,
  registerCompleteMobile,
  googleAuth,
} from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Register routes
// For Web
router.post("/auth/v1/register/web", registerUser);
// For Mobile
router.post("/auth/v2/register/mobile", registerMobileUser);
// for Mobile register complete
router.post("/auth/v2/register/complete", registerCompleteMobile);
// auth with google
router.post("/auth/google", googleAuth)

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
