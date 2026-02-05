import { assets } from "../assets/assets.js";
import apiClient from "../api/apiClient.js";

export const createPost = async (postData) => {
  try {
    const response = await apiClient.post("/posts", postData);
    return response.data;
  } catch (error) {
    console.error(
      "Create Post Error:",
      error.response?.data?.message || error.message,
    );
    throw error;
  }
};

export const getPosts = async (page = 1) => {
  try {
    const response = await apiClient.get(`/posts?page=${page}&limit=10`);
    return response.data;
  } catch (error) {
    console.error(" Get Post Error:", error.message);
  }
};

export const updatePost = async (post_id, payload) => {
  console.log("UPDATE PAYLOAD 👉", payload);

  try {
    const response = await apiClient.patch(`/posts/${post_id}`, payload);
    return response.data;
  } catch (error) {
    console.error(" Update Post Error:", error.message);
    throw error;
  }
};

export const deletePost = async (post_id) => {
  try {
    const response = await apiClient.delete(`/posts/${post_id}`);
    return response.data;
  } catch (error) {
    console.error(" Get Post Error:", error.message);
    throw error;
  }
};
