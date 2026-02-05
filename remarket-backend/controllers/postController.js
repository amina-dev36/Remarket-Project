import Post from "../models/Post.js";
import asyncHandler from "../utils/asyncHandler.js";
import imagekit from "../configs/imageKit.js";
import Bookmark from "../models/Bookmark.js";

// CREATE
export const createPost = async (req, res) => {
  console.log("RAW BODY:", req.body);

  try {
    const {
      item_name,
      description,
      price,
      payment_method,
      item_condition,
      post_images,
    } = req.body;

    if (post_images && post_images.length > 2) {
      return res.status(400).json({
        success: false,
        message: "Maximum 2 images allowed",
      });
    }

    let uploadUrls = [];

    if (post_images && post_images.length > 0) {
      const uploadPromises = post_images.map((base64) =>
        imagekit.upload({
          file: base64,
          fileName: `post_${Date.now()}.jpg`,
          folder: "/posts",
        }),
      );

      const response = await Promise.all(uploadPromises);
      uploadUrls = response.map((res) => res.url);
    }

    const newPost = await Post.create({
      seller_id: req.user.id,
      item_name,
      description,
      price,
      payment_method,
      item_condition,
      post_images: uploadUrls,
    });

    res.status(201).json({
      success: true,
      message: "The item listing has been successfully created.",
      data: newPost,
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// READ
export const getPosts = async (req, res) => {
  try {
    const sellerId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find({ seller_id: sellerId, deleted_at: null })
      .sort({
        created_at: -1,
      })
      .skip(skip)
      .limit(limit);

    const totalPost = await Post.countDocuments({
      seller_id: sellerId,
    });

    if (!posts || posts.length === 0) {
      return res.status(404).json({
        success: false,
        message: "We were unable to process your request.",
        data: null,
        error: {
          code: "POST_NOT_FOUND",
          details: "You haven't created any posts yet!",
        },
        meta: {
          endpoint: req.originalUrl,
          timestamp: new Date().toISOString(),
        },
      });
    }

    res.status(200).json({
      success: true,
      message: "Seller's posts retrived successfully.",
      data: posts,
      pagination: {
        current_page: page,
        total_pages: Math.ceil(totalPost / limit),
        has_more: page * limit < totalPost,
      },
      meta: {
        endpoint: req.originalUrl,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: {
        code: "SERVER_ERROR",
        details: error.message,
      },
    });
  }
};

// GET post by id and update view_count
export const getPostById = asyncHandler(async (req, res) => {
  const { post_id } = req.params;

  const post = await Post.findOneAndUpdate(
    {
      _id: post_id,
      delected_at: null,
    },
    {
      $inc: { view_count: 1 },
    },
    {
      new: true,
    },
  );

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  res.status(200).json({
    success: true,
    message: "view_count updated successfully!",
  });
});

// UPDATE
export const updatePost = asyncHandler(async (req, res) => {
  const {
    item_name,
    description,
    price,
    payment_method,
    item_status,
    item_condition,
    post_images,
  } = req.body;

  const post = await Post.findById(req.params.post_id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (post.seller_id.toString() !== req.user.id) {
    res.status(403);
    throw new Error("You can only update your own posts!");
  }

  if (item_name !== undefined) post.item_name = item_name;
  if (description !== undefined) post.description = description;
  if (price !== undefined) post.price = price;
  if (payment_method !== undefined) post.payment_method = payment_method;
  if (item_status !== undefined) post.item_status = item_status;
  if (item_condition !== undefined) post.item_condition = item_condition;
  if (post_images !== undefined) post.post_images = post_images;

  await post.save();

  res.status(200).json({
    success: true,
    message: "Post updated successfully!",
    data: {
      _id: post._id,
      item_name: post.item_name,
      description: post.description,
      price: post.price,
      item_status: post.item_status,
      item_condition: post.item_condition,
      payment_method: post.payment_method,
      post_images: post.post_images,
      view_count: post.view_count || 0,
      created_at: post.created_at,
      updated_at: new Date().toISOString(),
    },
    meta: {
      endpoint: `/api/posts/${req.params.post_id}`,
      timestap: new Date().toISOString(),
    },
  });
});

// DELETE
export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.post_id);

  if (!post) {
    res.status(404);
    throw new Error("Post not found");
  }

  if (post.seller_id.toString() !== req.user.id) {
    res.status(403);
    throw new Error("You can only delete your own posts!");
  }

  post.deleted_at = new Date();
  await post.save();

  res.status(200).json({
    success: true,
    message: "Post was successfully deleted from the feed!",
    data: {
      post_id: req.params.post_id,
      seller_id: req.user.id,
      delected_at: post.delected_at,
    },
    meta: {
      endpoint: `/api/posts/${req.params.post_id}`,
      timestap: new Date().toISOString(),
    },
  });
});

// Starting Buyer Logic

// api/feed?limit=3&cursor=pst_003&sort_by=created_at&order=desc
export const getFeed = asyncHandler(async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const cursor = req.query.cursor;

  const sortBy = req.query.sort_by || "created_at";
  const order = req.query.order === "asc" ? 1 : -1;

  let query = {
    item_status: "ACTIVE",
    deleted_at: null,
  };

  if (cursor) {
    query._id = { $lt: cursor };
  }

  const posts = await Post.find(query)
    .sort({ [sortBy]: order, _id: order })
    .limit(limit)
    .populate("seller_id", "userName profileImage");

  const nextCursor = posts.length > 0 ? posts[posts.length - 1]._id : null;

  res.status(200).json({
    success: true,
    message: "Feed retrieved successfully.",
    data: {
      posts: posts,
      next_cursor: nextCursor,
      has_more: posts.length === limit,
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  });
});

// BUYER SEARCH ITEM THEY LIKE
// api/feed/search?limit=2&q=jacket&cursor=pst_456&sort_field=item_name&order=asc
export const searchPosts = asyncHandler(async (req, res) => {
  const {
    q,
    limit = 2,
    cursor,
    sort_field = "created_at",
    order = "desc",
  } = req.query;

  const pageSize = parseInt(limit);
  const sortOrder = order === "asc" ? 1 : -1;

  let query = {
    item_status: "ACTIVE",
    deleted_at: null,
    $or: [
      { item_name: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } },
    ],
  };

  if (cursor) {
    query._id = sortOrder === 1 ? { $gt: cursor } : { $lt: cursor };
  }

  const posts = await Post.find(query)
    .sort({ [sort_field]: sortOrder, _id: sortOrder })
    .limit(limit)
    .populate("seller_id", "userName profileImage");

  const nextCursor = posts.length > 0 ? posts[posts.length - 1]._id : null;

  res.status(200).json({
    success: true,
    message: `Search results for "${q}`,
    data: {
      posts,
      next_cursor: nextCursor,
      has_more: posts.length === pageSize,
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  });
});

// /api/posts/pst_77215/toggle-save
export const toggleSavePost = asyncHandler(async (req, res) => {
  const { post_id } = req.params;
  const buyer_id = req.user.id;

  const postExists = await Post.findById(post_id);
  if (!postExists) {
    res.status(404);
    throw new Error("Post not found");
  }

  const existingBookmark = await Bookmark.findOne({ buyer_id, post_id });

  if (existingBookmark) {
    await Bookmark.findByIdAndDelete(existingBookmark._id);

    return res.status(200).json({
      success: true,
      message: "Post removed from saves.",
      data: [
        {
          is_saved: false,
          post_id: post_id,
        },
      ],
      meta: { endpoint: req.originalUrl, timestamp: new Date().toISOString() },
    });
  } else {
    const newBookmark = await Bookmark.create({
      buyer_id,
      post_id,
    });

    return res.status(201).json({
      success: true,
      message: "Post has been saved!",
      data: [
        {
          bookmark_id: newBookmark._id,
          buyer_id: buyer_id,
          post_id: post_id,
          is_saved: true,
        },
      ],
      meta: { endpoint: req.originalUrl, timestamp: new Date().toISOString() },
    });
  }
});

// api/saved-posts?page=1&limit=6
export const getSavePosts = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 6;
  const skip = (page - 1) * limit;

  const bookmarks = await Bookmark.find({ buyer_id: req.user.id })
    .populate({
      path: "post_id",
      select: "item_name price post_images item_status item_condition",
      match: { deleted_at: null },
    })
    .sort({ createdAt: -1 }) // desecding
    .skip(skip)
    .limit(limit);

  const validBookmarks = bookmarks.filter((bm) => bm.post_id !== null);

  const totalSaved = await Bookmark.countDocuments({ buyer_id: req.user.id });

  res.status(200).json({
    success: true,
    message: "Saved posts retrieved successfully.",
    data: validBookmarks.map((bm) => ({
      bookmark_id: bm._id,
      saved_at: bm.createdAt,
      post_details: bm.post_id,
    })),
    pagination: {
      current_page: page,
      total_pages: Math.ceil(totalSaved / limit),
      has_more: page * limit < totalSaved,
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  });
});

// api/saved-posts/{bookmark_id}
export const getSavePostDetails = asyncHandler(async (req, res) => {
  const { bookmark_id } = req.params;

  const bookmark = await Bookmark.findById(bookmark_id).populate({
    path: "post_id",
    populate: {
      path: "seller_id",
      select: "userName profileImage trustedVerified",
    },
  });

  if (!bookmark || !bookmark.post_id) {
    res.status(404);
    throw new Error("The saved items is no longer available!");
  }

  const post = bookmark.post_id;
  post.view_count += 1;
  await post.save();

  const seller = post.seller_id;

  res.status(200).json({
    success: true,
    message: "Post details retrieved successfully.",
    data: {
      bookmark_id: bookmark._id,
      post_details: {
        post_id: post._id,
        post_name: post.item_name,
        description: post.description,
        price: post.price,
        item_contion: post.item_condition.toLowerCase(),
        post_status: post.item_status.toLowerCase(),
        view_count: post.view_count,
        is_saved: true,
        created_at: post.created_at,
        post_images: post.post_images || [],
      },
      seller_details: {
        seller_id: seller?._id || "unkown",
        seller_name: seller?.userName || "Delected User",
        seller_image: seller?.profileImage || [],
        account_status: seller?.accountStatus || "active",
      },
    },
    meta: {
      endpoint: `/api/saved-posts/${bookmark_id}`,
      timestamp: new Date().toISOString(),
    },
  });
});

// api/posts/{post_id}/preview Check out before order the post
export const getCheckoutPreview = asyncHandler(async (req, res) => {
  const { post_id } = req.params;

  const post = await Post.findById(post_id).populate(
    "seller_id",
    "userName profileImage address payment_method",
  );

  if (!post || post.item_status !== "ACTIVE" || post.deleted_at !== null) {
    res.status(404);
    throw new Error("This item is no longer available for purchase.");
  }

  res.status(200).json({
    success: true,
    message: "Checkout preview retrieved successfully!",
    data: {
      post_id: post._id,
      post_name: post.item_name,
      price: post.price,
      post_images: post.post_images
    },
    payment_options: {
      accepted_method: post.payment_method,
    },
    meta: {
      endpoint: req.originalUrl,
      timestamp: new Date().toISOString(),
    },
  })
});
