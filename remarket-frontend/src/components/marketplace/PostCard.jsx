import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { useAuth } from "../../context/AuthContext";
import { assets } from "../../assets/assets.js";
import { formatDistanceToNow } from "date-fns";
import usePostStore from "../../store/usePostStore.js";
import { deletePost, updatePost } from "../../api/postService.js";
import { toast } from "react-toastify";
import PostModal from "./PostModal.jsx";

const PostCard = ({ post, authorName }) => {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [menuIconClick, setMenuIconClick] = useState(false);
  const menuRef = useRef(null);

  // update and remove from zustand
  const { removePost, replacePost } = usePostStore();

  // time crated
  const createdAt = post.created_at ? new Date(post.created_at) : null;
  const timeAgo = createdAt
    ? formatDistanceToNow(createdAt, { addSuffix: true })
    : "Unknown date";

  // profile image
  const { user } = useAuth();
  const userImage = user?.seller_image?.[0] || assets.user_placeholder;

  // post images
  const postImages = Array.isArray(post.post_images) ? post.post_images : [];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuIconClick(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // handle DELETE
  const handleDelete = async () => {
    const postId = post._id;
    if (!postId) {
      console.error("Post ID is missing from object:", post);
      toast.error("Error: Post ID not found.");
      return;
    }
    try {
      const data = await deletePost(postId);
      toast.success(data.message || "Post delected!");

      removePost(postId);
    } catch (error) {
      toast.error("Failed to delete post");
      console.error(error);
    }
  };

  const displayPrice = `${post.price} MMK`;
  const deliveryText =
    post.payment_method === "CASH_ON_DELIVERY"
      ? "Cash on delivery (Yangon)"
      : post.payment_method;

  return (
    <>
      <div className="bg-white rounded-[12px] py-4 px-4 shadow-sm w-full">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 mb-3 min-w-0">
            <img
              src={userImage}
              alt="profile"
              className="w-8 h-8 rounded-full shrink-0 object-cover"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <p className="text-[10px] font-semibold text-gray truncate">
                  {authorName}
                </p>
              </div>
              <p className="text-[10px] text-gray">{timeAgo}</p>
            </div>
          </div>

          <div className="relative shrink-0" ref={menuRef}>
            <Icon
              onClick={() => setMenuIconClick(!menuIconClick)}
              icon="bi:three-dots"
              className="text-secondary cursor-pointer text-2xl hover:bg-primary rounded-full"
            />
            {menuIconClick && (
              <div className="absolute right-0 mt-1 w-[135px] bg-primary rounded-b-xl rounded-tl-xl shadow-sm z-50 p-1 font-text">
                <button
                  onClick={() => setIsEditOpen(true)}
                  className="w-full flex items-center gap-2 text-secondary text-sm hover:bg-secondary hover:text-white cursor-pointer p-1 rounded-b-lg rounded-tl-lg"
                >
                  <Icon icon="ic:baseline-edit" /> Edit Post
                </button>
                <button
                  onClick={handleDelete}
                  className="w-full flex items-center gap-2 text-sm text-secondary hover:bg-secondary hover:text-white cursor-pointer p-1 rounded-b-lg rounded-tl-lg"
                >
                  <Icon icon="lucide:trash-2" /> Delete Post
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="relative">
          <p
            className={`text-xs text-black leading-relaxed font-text break-words ${
              !isExpanded ? "line-clamp-3" : ""
            }`}
          >
            {post.description}
          </p>
          {!isExpanded && post.description.length > 100 && (
            <div className="absolute bottom-0 right-0 bg-white pl-2">
              <span
                onClick={() => setIsExpanded(true)}
                className="text-black font-semibold cursor-pointer text-xs"
              >
                ... See More
              </span>
            </div>
          )}
          {isExpanded && (
            <button
              onClick={() => setIsExpanded(false)}
              className="text-black font-semibold cursor-pointer block text-xs"
            >
              Show Less
            </button>
          )}
        </div>

        {postImages.length > 0 && (
          <div
            className={`grid gap-4 my-4 ${postImages.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}
          >
            {postImages.map((img, index) => (
              <img
                src={img}
                key={index}
                alt="post"
                className="w-full h-65 object-cover rounded-lg"
              />
            ))}
          </div>
        )}

        <div className="text-gray flex flex-wrap justify-between items-center gap-y-2 text-xs font-semibold pt-2">
          <div className="flex items-center gap-2 flex-wrap">
            <p>{displayPrice}</p>
            <span className="h-[14px] w-[1px] bg-gray hidden sm:block"></span>
            <p>{deliveryText}</p>
          </div>
          <div className="flex items-center gap-2 font-medium flex-wrap">
            <p className="border border-gray rounded-lg px-1.5">
              {post.item_status}
            </p>
            <p className="border border-gray rounded-lg px-1.5">
              {post.item_condition}
            </p>
            <span className="flex items-center gap-[1px]">
              <Icon icon="mdi:eye" /> {post.view_count}
            </span>
          </div>
        </div>
      </div>
      {isEditOpen && (
        <PostModal
          isOpen={isEditOpen}
          onClose={() => setIsEditOpen(false)}
          mode="edit"
          post={post}
        />
      )}
    </>
  );
};

export default PostCard;
