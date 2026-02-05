import React from "react";
import { Icon } from "@iconify/react";
import { assets } from "../../assets/assets";

const DetailOrder = ({ order, closeDetail }) => {
  if (!order) return null;

  const isCancelled = order.status === "cancel";
  const isConfirmed = order.status === "confirm";

  const formatDate = (dateString) => {
    if (!dateString) return "Date not available";
    const date = new Date(dateString);

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="bg-white rounded-[1.5rem] p-8 shadow-lg relative animate-in fade-in zoom-in duration-300 border border-gray-100 max-h-[540px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] font-text">
      
      {/* Close button */}
      <button
        onClick={closeDetail}
        className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
      >
        <Icon icon="mdi:cross-circle" className="text-secondary text-2xl mt-[4px]" />
      </button>

      {/* Header */}
      <h2 className="text-2xl font-bold text-gray-900 mb-10 text-left">
        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}ed Order
      </h2>

      {/* Product images */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        {order.images?.map((img, i) => (
          <img key={i} src={img} className="w-full h-48 rounded-2xl object-cover" />
        ))}
      </div>

      {/* Buyer info and order details */}
      <div className="space-y-6 text-[15px] text-font">
        {/* Buyer Information */}
        <div className="flex items-start text-left">
          <span className="w-40 md:w-44 text-font shrink-0">Buyer Information</span>
          <span className="mx-2 text-font">:</span>
          <div className="flex-col flex gap-[10px] ml-2 overflow-hidden">
            <img
              src={order.buyerAvatar || assets.user_5} // optional avatar from backend
              className="w-12 h-12 rounded-full object-cover shrink-0"
              alt="avatar"
            />
            <div className="space-y-1 min-w-0">
              <p className="font-bold text-font truncate mt-[5px]">{order.name}</p>
              <p className="text-font text-sm break-words leading-relaxed">{order.address}</p>
              <p className="text-font text-sm">{order.phone?.[0]}</p>
            </div>
          </div>
        </div>

        {/* Order Item */}
        <div className="flex items-center text-left">
          <span className="w-40 md:w-44 text-gray-700 shrink-0">Order Item</span>
          <span className="mx-2 text-font">:</span>
          <span className="ml-4 text-font font-medium truncate">{order.item}</span>
        </div>

        {/* Price */}
        <div className="flex items-center text-left">
          <span className="w-40 md:w-44 text-gray-700 shrink-0">Price</span>
          <span className="mx-2 text-font">:</span>
          <span className="ml-4 text-font font-medium truncate">{order.price}</span>
        </div>

        {/* Order Date */}
        <div className="flex items-center text-left">
          <span className="w-40 md:w-44 text-gray-700 shrink-0">Order Date</span>
          <span className="mx-2 text-font">:</span>
          <span className="ml-4 text-font font-medium truncate">
            {formatDate(order.orderedAt)}
          </span>
        </div>

        {/* Optional fields for confirmed orders */}
        {!isCancelled && (
          <>
            <div className="flex items-center text-left">
              <span className="w-40 md:w-44 text-gray-700 shrink-0">Estimated Delivery Time</span>
              <span className="mx-2 text-font">:</span>
              <span className="ml-4 text-font font-medium truncate">Within 3 or 5 days</span>
            </div>

            <div className="flex items-center text-left">
              <span className="w-40 md:w-44 text-gray-700 shrink-0">Cancellation Policy</span>
              <span className="mx-2 text-font">:</span>
              <span className="ml-4 text-font font-medium truncate">Can be cancel within [24 hr]</span>
            </div>
          </>
        )}
      </div>

      {/* Footer status */}
      <div className="mt-12">
        <p
          className={`w-full py-3.5 text-center font-semibold text-[16px] ${
            isCancelled ? "text-red-400" : isConfirmed ? "text-secondary" : "text-red-400"
          }`}
        >
          {isCancelled
            ? "The order has been cancelled"
            : isConfirmed
            ? "Confirmed order"
            : "Rejected order"}
        </p>
      </div>
    </div>
  );
};

export default DetailOrder;
