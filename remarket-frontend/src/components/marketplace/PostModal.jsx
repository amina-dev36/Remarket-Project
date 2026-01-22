import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { postService } from "../../api/postService.js";
import Button from "../ui/Button.jsx";

const PostModal = ({ isOpen, onClose, onPostCreated, user }) => {
  const [formData, setFormData] = useState({
    description: "",
    price: "",
    delivery: "",
    status: "",
    condition: "",
    images: [],
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const postPayload = {
      ...formData,
      authorName: user.name,
      authorAvatar: user.image,
    };

    const result = await postService.createPost(postPayload);

    if (result.success) {
      onPostCreated(result.data);
      setLoading(false);
      onClose();
    }
  };

  return (
    <div className="inset-0 fixed p-4 backdrop-brightness-50 z-[100] flex items-center justify-center">
      <div className="bg-light w-full max-w-[354px] min-h-[410px] h-auto rounded-[12px] shadow-sm relative p-4 md:p-[18px]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer z-10"
        >
          <Icon icon="mdi:cross-circle" className="text-secondary text-2xl" />
        </button>

        <div className="flex items-center gap-2">
          <img 
            src={user.image} 
            alt="user" 
            className="w-8 h-8 rounded-full object-cover" 
          />
          <div className="flex items-center gap-1 text-sm min-w-0">
            <p className="text-gray font-semibold truncate">{user.name}</p>
            {user.isTrusted && (
              <Icon
                icon="lucide:badge-check"
                className="text-secondary w-3 h-3 shrink-0"
              />
            )}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col">
          <textarea
            placeholder="Description for return..."
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            className="rounded-[12px] outline-none border border-secondary w-full text-gray p-3 text-sm h-[80px] md:h-[93px] mt-4 mb-4 resize-none"
          ></textarea>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <div className="relative">
              <input
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                placeholder="Price"
                className="border border-secondary rounded-[12px] h-[32px] text-gray outline-none w-full px-3 text-xs pr-10"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-bold text-gray pointer-events-none">
                MMK
              </span>
            </div>

            <div className="relative">
              <select
                name="delivery"
                value={formData.delivery}
                onChange={handleChange}
                required
                className="w-full h-[32px] pl-3 pr-8 border border-secondary rounded-[12px] outline-none text-xs text-gray appearance-none cursor-pointer bg-transparent"
              >
                <option value="" disabled hidden>Delivery</option>
                <option value="Yangon">Yangon</option>
                <option value="Mandalay">Mandalay</option>
              </select>
              <Icon
                icon="icon-park-outline:down"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-sm pointer-events-none"
              />
            </div>

            <div className="relative">
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
                className="w-full h-[32px] pl-3 pr-8 border border-secondary rounded-[12px] outline-none text-xs text-gray appearance-none cursor-pointer bg-transparent"
              >
                <option value="" disabled hidden>Status</option>
                <option value="Active">Active</option>
                <option value="Remove">Remove</option>
              </select>
              <Icon
                icon="icon-park-outline:down"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-sm pointer-events-none"
              />
            </div>

            <div className="relative">
              <select
                name="condition"
                value={formData.condition}
                onChange={handleChange}
                required
                className="w-full h-[32px] pl-3 pr-8 border border-secondary rounded-[12px] outline-none text-xs text-gray appearance-none cursor-pointer bg-transparent"
              >
                <option value="" disabled hidden>Condition</option>
                <option value="New">New</option>
                <option value="Used">Used</option>
              </select>
              <Icon
                icon="icon-park-outline:down"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-sm pointer-events-none"
              />
            </div>
          </div>

          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center cursor-pointer border border-dashed border-secondary my-5 shrink-0 hover:bg-gray-50 transition-colors">
            <Icon
              icon="solar:gallery-add-bold"
              className="text-secondary text-xl"
            />
          </div>

          <Button 
            disabled={loading} 
            type="submit" 
            className="w-full text-sm hover:bg-white transition-all py-2"
          >
            {loading ? "Posting..." : "Post"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default PostModal;