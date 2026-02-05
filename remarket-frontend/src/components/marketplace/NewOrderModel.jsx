import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { assets } from "../../assets/assets.js";
import Button from "../ui/Button.jsx";
import { updateOrderStatus } from "../../api/orderService.js";
import Loading from "../ui/Loading.jsx";
import { toast } from "react-toastify";
import useOrderStore from "../../store/useOrderStore.js";

const NewOrderModel = ({
  order = {},
  onClose = () => {},
  isLoading = false,

}) => {
  const [isRejectUpdating, setIsRejectUpdating] = useState(false);
  const [isConfirmUpdating, setIsConfirmUpdating] = useState(false);

  const { removeOrder } = useOrderStore();

  const isAnyUpdating = isRejectUpdating || isConfirmUpdating;

  const formatDate = (dateString) => {
    if (!dateString) return "Date not available";
    const date = new Date(dateString);

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const images =
    order.images && order.images.length > 0 ? order.images : [assets.product_1];

  const handleStatusUpdate = async (newStatus) => {
    if (newStatus === "confirm") setIsConfirmUpdating(true);
    else setIsRejectUpdating(true);
    try {
      await updateOrderStatus(order.id, newStatus);
      toast.success(
        `Order ${newStatus === "confirm" ? "Confirmed" : "Rejected"}!`,
        {
          position: "top-right",
        },
      );
      setTimeout(() => {
        removeOrder(order.id);
        onClose();
      }, 1000);
    } catch (error) {
      alert("Failed to update order");
    } finally {
      setIsConfirmUpdating(false);
      setIsRejectUpdating(false);
    }
  };

  return (
    <div className="text-black flex flex-col ">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 ">
        <h1 className="font-semibold text-lg">New Order</h1>
        <button
          onClick={onClose}
          className="cursor-pointer transition-transform hover:scale-110"
        >
          <Icon icon="mdi:cross-circle" className="text-secondary text-2xl" />
        </button>
      </div>

      {/* Product Images */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {images.slice(0, 3).map((img, index) => (
          <img
            key={index}
            src={img}
            alt="order"
            className="w-full aspect-[136/148] object-cover rounded-xl border border-gray-100"
          />
        ))}
      </div>

      {/* Info Section */}
      <div className="text-sm text-black space-y-2">
        {/* Buyer Row */}
        <div className="grid grid-cols-[120px_60px_1fr] items-start">
          <span className="text-gray md:text-black">Buyer Information</span>
          <span className="text-center">:</span>
          <div className="flex flex-col gap-1">
            <img
              src={assets.user_5}
              alt="buyer"
              className="w-8 h-8 rounded-full"
            />
            <p className="font-semibold">{order.name || "Buyer Name"}</p>
            <p className="text-xs">
              {order.address || "13 street, Thamine township, Yangon"}
            </p>
            <p className="text-xs">{order.phone || "09123456789"}</p>
          </div>
        </div>

        {/* Item Row */}
        <div className="grid grid-cols-[120px_60px_1fr] items-center">
          <span className="text-gray md:text-black">Order item</span>
          <span className="text-center">:</span>
          <p>{order.item}</p>
        </div>

        <div className="grid grid-cols-[120px_60px_1fr] items-center">
          <span className="text-gray md:text-black">Price</span>
          <span className="text-center">:</span>
          <p>{order.price}</p>
        </div>

        {/* Date Row */}
        <div className="grid grid-cols-[120px_60px_1fr] items-center">
          <span className="text-gray md:text-black">Order date</span>
          <span className="text-center">:</span>
          <p>{formatDate(order.orderedAt)}</p>
        </div>

        {/* Delivery Row */}
        <div className="grid grid-cols-[120px_60px_1fr] items-center">
          <span className="text-gray md:text-black">Delivery time</span>
          <span className="text-center">:</span>
          <p>"Within 3 or 5 days"</p>
        </div>

        {/* Cancel Row */}
        <div className="grid grid-cols-[120px_60px_1fr] items-center">
          <span className="text-gray md:text-black">Cancellation</span>
          <span className="text-center">:</span>
          <p className="text-xs italic">"can be cancel within [24 hr]"</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-3">
        <Button
          disabled={isAnyUpdating}
          onClick={() => handleStatusUpdate("reject")}
          className="w-full hover:bg-white"
        >
          {isRejectUpdating ? <Loading /> : "Reject order"}
        </Button>
        <Button
          disabled={isAnyUpdating}
          onClick={() => handleStatusUpdate("confirm")}
          className="w-full hover:bg-white"
        >
          {isConfirmUpdating ? <Loading /> : "Confirm order"}
        </Button>
      </div>
    </div>
  );
};

export default NewOrderModel;
