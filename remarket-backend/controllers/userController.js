import User from "../models/User.js";
import Post from "../models/Post.js";
import asyncHandler from "../utils/asyncHandler.js";
import fs from "fs";
import imagekit from "../configs/imageKit.js";
import Order from "../models/Order.js";

// Seller endpoints
export const getSellerProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    error.code = "USER_NOT_FOUND";
    throw error;
  }

  const totalItemsListed = await Post.countDocuments({
    seller_id: req.user.id,
  });

  const totalSold = await Order.countDocuments({
    seller_id: req.user.id,
    order_status: "confirm",
  });

  const totalCancelled = await Order.countDocuments({
    seller_id: req.user.id,
    order_status: "cancel",
  });

  res.status(200).json({
    success: true,
    message: "Seller profile details retrieved successfully.",
    data: {
      profile: {
        seller_id: user._id,
        name: user.userName,
        seller_image: user.profileImage || [],
        seller_address: user.address || "No address set",
        is_verified: user.isVerified,
        phone_number: user.phoneNo[0],
        social_link: user.socialMediaLink || "",
      },
      statistics: {
        total_sold: totalSold,
        total_ordered: totalItemsListed,
        total_cancelled: totalCancelled,
      },
    },
    meta: {
      endpoint: "api/profile/v1",
      timestamp: new Date().toISOString(),
    },
  });
});

export const updateSellerProfile = asyncHandler(async (req, res) => {
  const { name, email, phone_number, address, social_link } = req.body;

  const user = await User.findById(req.user.id);

  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  const isVerificationRequest = address && social_link;

  if (isVerificationRequest) {
    user.address = address;
    user.socialMediaLink = social_link;
    user.isVerified = true;
    user.verifiedAt = new Date();

    await user.save();

    return res.status(200).json({
      success: true,
      message: "You are now verified person",
      data: {
        profile: {
          social_link: user.socialMediaLink,
          is_verified: user.isVerified,
          verified_at: new Date().toISOString(),
        },
      },
      meta: {
        endpoint: "/api/profile/v1",
        timestamp: new Date().toISOString(),
      },
    });
  } else {
    if (name) user.userName = name;
    if (email) user.email = email;
    if (phone_number) {
      try {
        const parsedPhones = JSON.parse(phone_number);
        user.phoneNo = Array.isArray(parsedPhones)
          ? parsedPhones
          : [phone_number];
      } catch (error) {
        user.phoneNo = [phone_number];
      }
    }

    if (req.file) {
      const response = await imagekit.upload({
        file: req.file.buffer,
        fileName: req.file.originalname,
      });

      const url = imagekit.url({
        path: response.filePath,
        transformation: [
          { quality: "auto" },
          { format: "webp" },
          { width: "512" },
        ],
      });
      user.profileImage = [url];
    }

    await user.save();
    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        profile: {
          seller_id: user._id,
          userName: user.userName,
          seller_image: user.profileImage,
          email: user.email,
          phoneNo: user.phoneNo,
          seller_address: user.address,
          is_verified: user.isVerified,
        },
      },
      meta: {
        endpoint: "/api/profile/v1",
        timestamp: new Date().toISOString(),
      },
    });
  }
});

export const getPublicSellerProfile = asyncHandler(async (req, res) => {
  const { seller_id } = req.params;

  const user = await User.findById(seller_id).select("-password");

  if (!user || user.accountType !== "Seller") {
    return res.status(404).json({
      success: false,
      message: "Seller not found",
    });
  }

  const totalItemsListed = await Post.countDocuments({ seller_id });
  const totalSold = await Order.countDocuments({
    seller_id,
    order_status: "confirm",
  });
  const totalCancelled = await Order.countDocuments({
    seller_id,
    order_status: { $in: ["cencel", "reject"] },
  });

  // success response
  res.status(200).json({
    success: true,
    message: "Seller profile retrieved successfully.",
    data: {
      profile: {
        seller_id: user._id,
        seller_name: user.userName,
        seller_image: user.profileImage || [],
        seller_address: user.address || "No address set",
        is_verified: user.isVerified,
        phone_number: user.phoneNo[0],
        social_media_links: {
          facebook: user.socialMediaLink || "",
        },
      },
      statistics: {
        total_sold: totalSold,
        total_ordered: totalItemsListed,
        total_cancelled: totalCancelled,
      },
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  });
});

// Buyer endpoints
// api/profile/v2 GET buyer profile
export const getBuyerProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.status(200).json({
    success: true,
    message: "Buyer profile retrieved successfully.",
    data: {
      buyer_id: user._id,
      name: user.userName,
      email: user.email,
      phone_number: user.phoneNo || [],
      address: user.address || "No address set",
      profile_image: user.profileImage || [],
      account_type: user.accountType,
      created_at: user.createdAt,
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  });
});

// api/profile/v2 UPDATE buyer profile
export const updateBuyerProfile = asyncHandler(async (req, res) => {
  const { buyer_name, email, phone_number } = req.body;

  const user = await User.findById(req.user.id);

  if (!user) {
    res.status(404);
    throw new Error("Buyer not found");
  }

  // Update fields
  if (buyer_name) user.userName = buyer_name;
  if (email) user.email = email;
  if (phone_number) {
    user.phoneNo = [phone_number];
  }

  if (req.file) {
    const response = await imagekit.upload({
      file: req.file.buffer,
      fileName: req.file.originalname,
    });

    const url = imagekit.url({
      path: response.filePath,
      transformation: [
        { quality: "auto" },
        { format: "webp" },
        { width: "512" },
      ],
    });
    user.profileImage = [url];
  } 

  await user.save();

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    data: {
      buyer_name: user.userName,
      email: user.email,
      phone_number: user.phoneNo[0],
      buyer_image: user.profileImage
    },
    meta: {
      endpoint: "/api/profile/v1",
      timestamp: new Date().toISOString(),
    },
  });
});
