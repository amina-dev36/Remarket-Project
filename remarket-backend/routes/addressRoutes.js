import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  addBuyerAddress,
  getAddressDetail,
  getBuyerAddressHistory,
  updateAddress,
} from "../controllers/addressController.js";

const router = express.Router();

// CREATE
router.post("/addresses", protect, addBuyerAddress);
// READ history
router.get("/addresses/history", protect, getBuyerAddressHistory);
// UPDATE specific address
router.patch("/addresses/:address_id", protect, updateAddress);
// GET specific address
router.get("/addresses/:address_id", protect, getAddressDetail);

export default router;
