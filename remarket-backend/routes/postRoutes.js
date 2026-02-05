import express from "express";
import protect from "../middlewares/authMiddleware.js";
import {
  createPost,
  deletePost,
  getCheckoutPreview,
  getFeed,
  getPostById,
  getPosts,
  getSavePostDetails,
  getSavePosts,
  searchPosts,
  toggleSavePost,
  updatePost,
} from "../controllers/postController.js";

const router = express.Router();

// CREATE
router.post("/posts", protect, createPost);

// READ (GET /api/posts?sort=created_at)
router.get("/posts", protect, getPosts);

// GET specific post and update view_count
router.get("/post/:post_id", getPostById);

// UPDATE
router.patch("/posts/:post_id", protect, updatePost);

// DELETE
router.delete("/posts/:post_id", protect, deletePost);



// Starting routes for buyer
router.get("/feed", getFeed);

// Buyer search what they want to buy
router.get("/feed/search", searchPosts);

// Buyer save post they like
router.post("/posts/:post_id/toggle-save", protect, toggleSavePost);

// Buyer get all save posts
router.get("/saved-posts", protect, getSavePosts);

// Buyer get save post detail
router.get("/saved-posts/:bookmark_id", protect, getSavePostDetails);

// Checkout post before place order
router.get("/posts/:post_id/preview", protect, getCheckoutPreview);

export default router;
