import asyncHandler from "../utils/asyncHandler.js";
import Order from "../models/Order.js";
import Post from "../models/Post.js";

// CREATE new order from the buyer side
export const createOrder = asyncHandler(async (req, res) => {
  const { post_id } = req.body;

  const post = await Post.findById(post_id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  console.log("Post Found:", post);
  console.log("Seller ID found on post:", post.user_id || post.user);

  const order = await Order.create({
    buyer_id: req.user.id,
    seller_id: post.seller_id,
    post_id: post._id,
    price: post.price,
    order_status: "pending",
    is_read: false,
  });

  res.status(201).json({
    success: true,
    message: "Order placed successfully!",
    data: {
      order_id: order._id,
      post_id: order.post_id,
      ordered_at: order.createdAt,
    },
    meta: {
      endpoint: "api/orders",
      timestamp: new Date().toISOString(),
    },
  });
});

export const getSellerOrders = asyncHandler(async (req, res) => {
  const sellerId = req.user.id;
  const { status, page = 1, limit = 10 } = req.query;

  let query = { seller_id: sellerId };
  if (status) {
    const statusArray = status.split(",");
    query.order_status = { $in: statusArray };
  }

  const skip = (page - 1) * limit;

  const orders = await Order.find(query)
    .populate("post_id", "item_name description post_images")
    .populate("buyer_id", "userName profileImage phoneNo address")
    .sort({ updatedAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  // Count total orders for pagination
  const totalOrders = await Order.countDocuments(query);

  // Format response
  const formattedData = orders.map((order) => ({
    order_id: order._id,
    ordered_at: order.createdAt,
    price: order.price,
    order_status: order.order_status,
    is_read: order.is_read,
    post_details: {
      post_id: order.post_id?._id,
      item_name: order.post_id?.item_name,
      description: order.post_id?.description,
      post_images: order.post_id?.post_images || [],
    },
    buyer_details: {
      buyer_id: order.buyer_id?._id,
      buyer_name: order.buyer_id?.userName,
      buyer_image: order.buyer_id?.profileImage || [],
      buyer_phone: order.buyer_id?.phoneNo,
      buyer_address: order.buyer_id?.address,
    },
  }));

  res.status(200).json({
    success: true,
    message: "Orders retrieved successfully.",
    data: formattedData,
    pagination: {
      total: totalOrders,
      page: parseInt(page),
      pages: Math.ceil(totalOrders / limit),
      hasNextPage: page * limit < totalOrders,
    },
    meta: {
      endpoint: "/api/orders",
      timestamp: new Date().toISOString(),
    },
  });
});

export const markAsRead = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.order_id);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  order.is_read = true;
  await order.save();

  res.status(200).json({
    success: true,
    message: "Order marked as read.",
    data: [
      {
        order_id: order._id,
        is_read: true,
        updated_at: order.updatedAt,
      },
    ],
    meta: {
      endpoint: `/api/orders/${req.params.order_id}`,
      timestamp: new Date().toISOString(),
    },
  });
});

export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { order_status } = req.body;

  const order = await Order.findById(req.params.order_id);

  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  if (req.user.id === order.buyer_id.toString()) {
    if (order_status !== "cancel") {
      res.status(403);
      throw new Error("Buyers can only cancel orders.");
    }
  } else if (req.user.id === order.seller_id.toString()) {
    if (!["confirm", "reject", "sold"].includes(order_status)) {
      res.status(403);
      throw new Error("Sellers can only confirm, reject, or mark as sold");
    }
  } else {
    res.status(403);
    throw new Error("Not authorized to update this order.");
  }

  order.order_status = order_status;
  await order.save();

  const statusMessages = {
    confirm: "Order has been confirmed by the seller!",
    reject: "Order has been rejected by the seller!",
    cancel: "Order has been cancelled by the buyer!",
  };

  res.status(200).json({
    success: true,
    message: statusMessages[order_status],
    data: [
      {
        order_id: order._id,
        order_status: order.order_status,
        updated_at: order.updatedAt,
      },
    ],
    meta: {
      endpoint: `/api/orders/${order._id}`,
      timestamp: new Date().toISOString(),
    },
  });
});

// api/orders/history?page=1&limit=10 get buyer order history
export const getBuyerOrderHistory = asyncHandler(async (req, res) => {
  const page = parseInt(req.params.page) || 1;
  const limit = parseInt(req.params.limit) || 10;
  const skip = (page - 1) * limit;

  const orders = await Order.find({ buyer_id: req.user.id })
    .populate("post_id", "item_name post_images")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const totalItems = await Order.countDocuments({ buyer_id: req.user.id });
  const totalPages = Math.ceil(totalItems / limit);

  const formattedData = orders.map((order) => {
    return {
      order_id: order._id,
      post_id: order.post_id?.id || null,
      item_name: order.post_id?.item_name || "Unkown Item",
      post_images: order.post_id?.post_images || [],
      order_status: order.order_status,
      can_cancel: order.order_status === "pending",
    };
  });

  res.status(200).json({
    success: true,
    message: "Order history retrieved successfully.",
    data: formattedData,
    pagination: {
      total_items: totalItems,
      total_pages: totalPages,
      current_page: page,
      limit: limit,
      has_next_page: page < totalPages,
      has_prev_page: page > 1,
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  });
});
