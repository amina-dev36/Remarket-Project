import React from "react";
import { assets } from "../../assets/assets.js";
import { Icon } from "@iconify/react";
import { useAuth } from "../../context/AuthContext.jsx";

const CreatePost = ({ onOpen }) => {
  const { user } = useAuth();

  const userImage = user?.seller_image?.[0] || assets.user_placeholder;

  return (
    <div className="bg-white rounded-[12px] w-full min-h-[60px] flex items-center justify-between px-3 gap-3 shadow-sm">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <img
          src={userImage}
          alt="profile"
          className="w-8 h-8 rounded-full shrink-0 object-cover"
        />
        <input
          onClick={onOpen}
          type="text"
          readOnly
          placeholder="Post something about to sell"
          className="text-gray bg-light px-4 py-2.5 rounded-[10px] flex-1 outline-none text-[12px] font-title cursor-pointer truncate"
        />
      </div>
      <Icon
        onClick={onOpen}
        icon="basil:edit-outline"
        className="text-secondary shrink-0 cursor-pointer w-6 h-6 hover:text-black"
      />
    </div>
  );
};

export default CreatePost;
