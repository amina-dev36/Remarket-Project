import Address from "../models/Address.js";
import asyncHandler from "../utils/asyncHandler.js";

// CREATE
export const addBuyerAddress = asyncHandler(async (req, res) => {
  const { name, buyer_address, delivery_instruction } = req.body;

  if (!name) {
    res.status(400);
    throw new Error("Please provide a buyer name.");
  }

  const addressCount = await Address.countDocuments({ user_id: req.user.id });

  const address = await Address.create({
    user_id: req.user.id,
    buyer_name: name,
    buyer_address,
    delivery_instruction,
    is_default: addressCount === 0,
  });

  res.status(201).json({
    success: true,
    message: "Delivery information added successfully.",
    data: {
      address_id: address._id,
      buyer_address: address.buyer_address,
      delivery_instruction: address.delivery_instruction,
      is_default: address.is_default,
      created_at: address.createdAt,
    },
    meta: {
      endpoint: "/api/addresses",
      timestamp: new Date().toISOString(),
    },
  });
});

// READ specific address
export const getAddressDetail = asyncHandler(async (req, res) => {
  const address = await Address.findOne({
    _id: req.params.address_id,
    user_id: req.user.id,
  });

  if (!address) {
    res.status(404);
    throw new Error("Address not found.");
  }

  res.status(200).json({
    success: true,
    message: "Address detail retrieved successfully.",
    data: {
      address_id: address._id,
      buyer_address: address.buyer_address,
      delivery_instruction: address.delivery_instruction,
      is_default: address.is_default,
      created_at: address.createdAt,
    },
    meta: {
      endpoint: `/api/addresses/${req.params.address_id}`,
      timestamp: new Date().toISOString(),
    },
  });
});

// UPDATE specific address
export const updateAddress = asyncHandler(async (req, res) => {
  const { buyer_address, delivery_instruction, is_default } = req.body;

  let address = await Address.findOne({
    _id: req.params.address_id,
    user_id: req.user.id,
  });

  if (!address) {
    res.status(404);
    throw new Error("Address not found");
  }

  if (is_default === true) {
    await Address.updateMany({ user_id: req.user.id }, { is_default: false });
  }

  address.buyer_address = buyer_address || address.buyer_address;
  address.delivery_instruction =
    delivery_instruction || address.delivery_instruction;
  address.is_default =
    is_default !== undefined ? is_default : address.is_default;

  const updatedAddress = await address.save();

  res.status(200).json({
    success: true,
    message: "Address updated successfully.",
    data: {
      address_id: updatedAddress._id,
      buyer_address: updatedAddress.buyer_address,
      delivery_instruction: updatedAddress.delivery_instruction,
      is_default: updatedAddress.is_default,
      updated_at: updatedAddress.updatedAt,
    },
  });
});

// READ ADDRESS history
export const getBuyerAddressHistory = asyncHandler(async (req, res) => {
  const addresses = await Address.find({ user_id: req.user.id }).sort(
    "-createdAt",
  );
  res.status(200).json({
    success: true,
    message: "User addresses retrieved successfully.",
    data: {
      buyer_id: req.user.id,
      addresses: addresses.map((address) => ({
        address_id: address._id,
        buyer_address: address.buyer_address,
        delivery_instruction: address.delivery_instruction,
        is_default: address.is_default,
        created_at: address.createdAt,
      })),
    },
    meta: {
      endpoint: "/api/addresses/history",
      timestamp: new Date().toISOString(),
    },
  });
});
