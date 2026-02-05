import express, { Router } from "express";
import {
  getBuyerProfile,
  getPublicSellerProfile,
  getSellerProfile,
  updateBuyerProfile,
  updateSellerProfile,
} from "../controllers/userController.js";
import protect from "../middlewares/authMiddleware.js";
import multer from "multer";

const router = express.Router();
const upload = multer();

// GET seller profile
router.get("/profile/v1", protect, getSellerProfile);

// Buyer looking at a seller
router.get("/profile/v1/:seller_id", getPublicSellerProfile);

// UPDATE seller profile
router.patch(
  "/profile/v1",
  protect,
  upload.single("seller_image"),
  updateSellerProfile,
);

// GET buyer profile
router.get("/profile/v2", protect, getBuyerProfile);

// UPDATE buyer profile
router.patch(
  "/profile/v2",
  protect,
  upload.single("buyer_image"),
  updateBuyerProfile,
);

export default router;
