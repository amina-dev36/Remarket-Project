import { assets } from "../assets/assets.js";

export const postService = {
  // GET all posts
  getAllPosts: async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    return [
      {
        id: 1,
        user: "Ko Kyaw Soe",
        description:
          "Looking for a comfy chair to add to your space? I'm selling my gently used chair that’s perfect for relaxing or working from home. It’s in great condition, with a stylish design that fits any decor. If you're interested, feel free to reach out for more details or to schedule a time to check it out!",
        price: "100000 MMK",
        delivery: "Cash on delivery",
        status: "Active",
        condition: "Used",
        images: [assets.product_3, assets.product_4],
      },
    ];
  },


  // CREATE new post 
  createPost: async (FormData) => {
    console.log(`API call: Sending data to /api/posts...`, FormData);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return { success: true, data: {...FormData, id: Date.now()}};
  }

  // DELETE post will come soon

  // UPDATE post will come soon
  
};
