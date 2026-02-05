import { create } from "zustand";
import { getPosts } from "../api/postService";

const usePostStore = create((set) => ({
  posts: [],

  setPosts: (posts) => set({ posts }),

  addPost: (newPost) =>
    set((state) => ({
      posts: [newPost, ...state.posts],
    })),

  replacePost: (postId, updatedPost) =>
    set((state) => ({
      posts: state.posts.map((p) =>
        p._id === postId ? { ...p, ...updatedPost } : p,
      ),
    })),
    
  removePost: (postId) =>
    set((state) => ({
      posts: state.posts.filter((p) => p._id !== postId),
    })),

  fetchPosts: async (page = 1) => {
    try {
      const data = await getPosts(page);
      if (data.success) {
        console.log(data);
        set({ posts: data.data });
      } else {
        console.error("Failed to fetch posts:", data.message);
      }
    } catch (error) {
      console.error("Error fetching posts:", error.message);
    }
  },
}));

export default usePostStore;
