import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { createPost, updatePost } from "../../api/postService.js";
import Button from "../ui/Button.jsx";
import usePostStore from "../../store/usePostStore.js";
import Loading from "../ui/Loading.jsx";
import { toast } from "react-toastify";
import { useAuth } from "../../context/AuthContext.jsx";
import { assets } from "../../assets/assets.js";
import { useOutletContext } from "react-router-dom";

const PostModal = ({ isOpen, onClose, mode = "create", post = null }) => {
  const { userData, isTrusted } = useOutletContext();
  if (!userData) return null;
  const userImage =
    userData.profile?.seller_image?.[0] || assets.user_placeholder;

  const { addPost, replacePost, removePost } = usePostStore();
  const [formData, setFormData] = useState({
    description: "",
    price: "",
    payment_method: "",
    item_status: "",
    item_condition: "",
    images: [],
  });
  const [loading, setLoading] = useState(false);

  const normalizeStatus = (status) => {
    if (status === "AVAILABLE") return "ACTIVE";
    return status;
  };

  useEffect(() => {
    if (mode === "edit" && post) {
      setFormData({
        description: post.description || "",
        price: post.price || "",
        payment_method: post.payment_method || "",
        item_condition: post.item_condition || "",
        item_status: normalizeStatus(post.item_status) || "",
        images: post.post_images || [],
      });
    }
  }, [mode, post]);

  // For Form
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // for images in from
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + formData.images.length > 2) {
      toast.warn("You can upload max 2 images");
      return;
    }

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          images: [...prev.images, reader.result],
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const postPayload = {
      item_name: formData.description.substring(0, 20) || "Test Item",
      description: formData.description || "No description",
      price: Number(formData.price),
      payment_method: formData.payment_method,
      item_condition: formData.item_condition,
      item_status: formData.item_status,
      post_images: formData.images,
    };

    try {
      let result;

      if (mode === "edit") {
        result = await updatePost(post._id, postPayload);
        replacePost(post._id, result.data);
        toast.success("Post updated successfully!");
      } else {
        result = await createPost({
          ...postPayload,
          item_name: formData.description.slice(0, 10) || "Item",
        });
        addPost(result.data);
        toast.success("Post created successfully!");
      }
      onClose();
    } catch (error) {
      toast.error("Post creation failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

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
            src={userImage}
            alt="user"
            className="w-8 h-8 rounded-full object-cover"
          />
          <div className="flex items-center gap-1 text-sm min-w-0">
            <p className="text-gray font-semibold truncate">
              {userData.profile?.name}
            </p>
            {isTrusted && (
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
                name="payment_method"
                value={formData.payment_method}
                onChange={handleChange}
                required
                className="w-full h-[32px] pl-3 pr-8 border border-secondary rounded-[12px] outline-none text-xs text-gray appearance-none cursor-pointer bg-transparent"
              >
                <option value="" disabled hidden>
                  Delivery
                </option>
                <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
                <option value="KBZ_PAY">KBZ Pay</option>
                <option value="AYAPAY">AYA Pay</option>
              </select>
              <Icon
                icon="icon-park-outline:down"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-sm pointer-events-none"
              />
            </div>

            <div className="relative">
              <select
                name="item_status"
                value={formData.item_status}
                onChange={handleChange}
                required
                className="w-full h-[32px] pl-3 pr-8 border border-secondary rounded-[12px] outline-none text-xs text-gray appearance-none cursor-pointer bg-transparent"
              >
                <option value="" disabled hidden>
                  Status
                </option>
                <option value="ACTIVE">Active</option>
                <option value="REMOVED">Remove</option>
              </select>
              <Icon
                icon="icon-park-outline:down"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-sm pointer-events-none"
              />
            </div>

            <div className="relative">
              <select
                name="item_condition"
                value={formData.item_condition}
                onChange={handleChange}
                required
                className="w-full h-[32px] pl-3 pr-8 border border-secondary rounded-[12px] outline-none text-xs text-gray appearance-none cursor-pointer bg-transparent"
              >
                <option value="" disabled hidden>
                  Condition
                </option>
                <option value="NEW">New</option>
                <option value="USED">Used</option>
              </select>
              <Icon
                icon="icon-park-outline:down"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary text-sm pointer-events-none"
              />
            </div>
          </div>

          {/* Selected images to show */}
          <div className="flex gap-2 mb-4 overflow-x-auto">
            <label className="w-12 h-12 bg-white rounded-xl flex items-center justify-center cursor-pointer border border-dashed border-secondary my-5 shrink-0 hover:bg-gray-50 transition-colors">
              <Icon
                icon="solar:gallery-add-bold"
                className="text-secondary text-3xl"
              />
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleImageChange}
              />
            </label>
            {formData.images.length > 0 && (
              <div className="flex gap-2 mb-4">
                {formData.images.map((img, index) => (
                  <div key={index} className="relative w-12 h-12 mt-4">
                    <img
                      src={img}
                      alt="preview"
                      className="w-full h-full rounded-lg object-cover"
                    />
                    {/* Cross button to remove image */}
                    <button
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({
                          ...prev,
                          images: prev.images.filter((_, i) => i !== index),
                        }));
                      }}
                      className="absolute -top-2 -right-2 bg-white rounded-full w-5 h-5 flex items-center justify-center shadow cursor-pointer"
                    >
                      <Icon
                        icon="mdi:close"
                        className="text-secondary w-3 h-3"
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button
            disabled={loading}
            type="submit"
            className="w-full text-sm hover:bg-white transition-all py-2"
          >
            {loading ? <Loading /> : mode === "edit" ? "Update Post" : "Post"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default PostModal;
