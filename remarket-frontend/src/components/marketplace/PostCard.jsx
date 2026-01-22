import React, { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";

const PostCard = ({ post }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [menuIconClick, setMenuIconClick] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuIconClick(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="bg-white rounded-[12px] py-4 px-4 shadow-sm w-full">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 mb-3 min-w-0">
          <img src={post.authorAvatar} alt="profile" className="shrink-0" />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <p className="text-[10px] font-semibold text-gray truncate">
                {post.authorName}
              </p>
              {/* {isTrusted && ( */}
              <Icon
                icon="lucide:badge-check"
                className="text-secondary text-xs mt-[2px]"
              />
              {/* )} */}
            </div>
            <p className="text-[10px] text-gray">10 mins ago</p>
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
              <button className="w-full flex items-center gap-2 text-secondary text-sm hover:bg-secondary hover:text-white cursor-pointer p-1 rounded-b-lg rounded-tl-lg">
                <Icon icon="ic:baseline-edit" /> Edit Post
              </button>
              <button className="w-full flex items-center gap-2 text-sm text-secondary hover:bg-secondary hover:text-white cursor-pointer p-1 rounded-b-lg rounded-tl-lg">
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

      {post.images && post.images.length > 0 && (
        <div
          className={`grid gap-4 my-4 ${
            post.images.length === 1 ? "grid-cols-1" : "grid-cols-2"
          }`}
        >
          {post.images.map((img, index) => (
            <img
              src={img}
              key={index}
              alt="post"
              className="w-full h-auto object-cover rounded-lg"
            />
          ))}
        </div>
      )}

      <div className="text-gray flex flex-wrap justify-between items-center gap-y-2 text-xs font-semibold pt-2">
        <div className="flex items-center gap-2 flex-wrap">
          <p>{post.price}</p>
          <span className="h-[14px] w-[1px] bg-gray hidden sm:block"></span>
          <p>{post.delivery} (Yangon)</p>
        </div>
        <div className="flex items-center gap-2 font-medium flex-wrap">
          <p className="border border-gray rounded-lg px-1.5">{post.status}</p>
          <p className="border border-gray rounded-lg px-1.5">
            {post.condition}
          </p>
          <span className="flex items-center gap-[1px]">
            <Icon icon="mdi:eye" /> 12
          </span>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
