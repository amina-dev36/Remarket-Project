import { assets } from "../assets/assets.js";

export const getNewOrders = async () => {
  return [
    {
      id: 1,
      name: "Ma Shoon Lae Oo",
      orderedAt: "2hr ago",
      description:
        "Looking for a comfy chair to add to your space? I'm selling my gently used chair that’s perfect for relaxing or working from home. It’s in great condition, with a stylish design that fits any decor. If you're interested, feel free to reach out for more details or to schedule a time to check it out!",
      images: [assets.product_1, assets.product_2],
    },
    {
      id: 2,
      name: "Ma Shoon Lae Oo",
      orderedAt: "2hr ago",
      description:
        "Looking for a comfy chair to add to your space? I'm selling my gently used chair that’s perfect for relaxing or working from home. It’s in great condition, with a stylish design that fits any decor. If you're interested, feel free to reach out for more details or to schedule a time to check it out!",
      images: [assets.product_1, assets.product_2],
    },
  ];
};
