import React, { useEffect, useState } from "react";
import CreatePost from "../../components/marketplace/CreatePost";
import PostModal from "../../components/marketplace/PostModal";
import { useOutletContext } from "react-router-dom";
import PostCard from "../../components/marketplace/PostCard";
import { postService } from "../../api/postService";
import { assets } from "../../assets/assets";
import NewOrderModel from "../../components/marketplace/NewOrderModel";

const Post = () => {
  const { userData, isTrusted, selectedOrder, setSelectedOrder } = useOutletContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [allPosts, setAllPosts] = useState([]);

  useEffect(() => {
    if (selectedOrder) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    }
  }, [selectedOrder]);

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await postService.getAllPosts();
      const formatted = data.map((p) => ({
        ...p,
        authorName: p.user,
        delivery: p.delivery || "Cash on delivery",
        authorAvatar: assets.user_4,
      }));
      setAllPosts(formatted);
    };
    fetchPosts();
  }, []);

  const handleNewPost = (newPost) => {
    setAllPosts([newPost, ...allPosts]);
  };

  return (
    <div className="flex flex-col gap-2 md:gap-3 lg:gap-6 w-full max-w-full overflow-x-hidden px-1 md:px-0">
      {/* 1. Create Post Input */}
      <CreatePost
        userAvatar={userData?.image}
        onOpen={() => setIsModalOpen(true)}
      />

      {/* 2. Create Post Modal Overlay */}
      <PostModal
        isOpen={isModalOpen}
        user={{ ...userData, isTrusted }}
        onClose={() => setIsModalOpen(false)}
        onPostCreated={handleNewPost}
      />

      {/* 3. The Feed List (Always Visible) */}
      <div className="flex flex-col gap-6 mb-10 w-full">
        {allPosts.map((post, index) => (
          <PostCard key={post.id || index} post={post} />
        ))}
      </div>

      {/* 4. New Order Model Overlay */}
      {selectedOrder && (
        <div className="fixed inset-0 p-4 backdrop-brightness-50 z-[100] flex items-center justify-center">
          {/* Clean container without scroll logic */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-light w-full max-w-[420px] sm:max-h-[521px] rounded-[12px] shadow-sm p-4 md:p-6"
          >
            <NewOrderModel
              order={selectedOrder}
              onClose={() => setSelectedOrder(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;