import React from "react";
import { assets } from "../../assets/assets.js";
import { Icon } from "@iconify/react";

const DetailOrder = ({
  data,
  closeDetail,
  currentStatus,
  canceldata,
  mode,
}) => {
  const isCancelled = mode === "cancel";
  const displayData = isCancelled ? canceldata || [] : data || [];

  return (
    <div className=" bg-white rounded-[1.5rem] p-8 shadow-lg relative animate-in fade-in zoom-in duration-300 border border-gray-100 max-h-[540px] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] font-text">
      {/* content here */}

      {/* cross button */}
      <button
        onClick={closeDetail}
        className="absolute right-6 top-6 text-gray-400 hover:text-gray-600 transition-colors"
      >
        <Icon
          icon="mdi:cross-circle"
          className="text-secondary text-2xl mt-[4px]"
        />
      </button>

      {/* header */}
      <h2 className="text-2xl font-bold text-gray-900 mb-10 text-left">
        {isCancelled
          ? "Cancelled Order"
          : currentStatus === true
          ? "Confirmed Order"
          : "Rejected Order"}
      </h2>

      {/* product Img for confimed or cancelled order  */}
      <div className="grid grid-cols-2 gap-4 mb-10 top-[10rem]">
        <img
          src={assets.product_1}
          className="w-full h-48 rounded-2xl object-cover"
          alt="p1"
        />
        <img
          src={assets.product_2}
          className="w-full h-48 rounded-2xl object-cover"
          alt="p2"
        />
      </div>

      <div className="space-y-6  text-[15px] text-font">
        {/* ... Buyer Info and other details */}

        {/* Other Info in Confirmed and Cancelled order */}
        {displayData.map((item, idx) => (
          <>
            <div className="flex items-start text-left ">
              <span className="w-40 md:w-44 text-font shrink-0">
                Buyer Information
              </span>
              <span className="mx-2 text-font">:</span>
              <div className="flex-col  flex gap-[10px] ml-2 overflow-hidden">
                <img
                  src={item.img}
                  className="w-12 h-12 rounded-full object-cover shrink-0"
                  alt="avatar"
                />
                <div className="space-y-1 min-w-0">
                  <p className="font-bold text-font truncate mt-[5px]">
                    {item.name}
                  </p>
                  <p className="text-font text-sm break-words leading-relaxed">
                    {item.address}
                  </p>
                  <p className="text-font text-sm">{item.phoneNumber}</p>
                </div>
              </div>
            </div>

            <div key={idx} className="flex items-center text-left">
              <span className="w-40 md:w-44 text-gray-700 shrink-0">
                Order item
              </span>
              <span className="mx-2 text-font">:</span>
              <span className="ml-4 text-font font-medium truncate">
                {item.orderitem}
              </span>
            </div>

            {/* {!isCancelled && ( */}
            <div key={idx} className="flex items-center text-left">
              <span className="w-40 md:w-44 text-gray-700 shrink-0">Price</span>
              <span className="mx-2 text-font">:</span>
              <span className="ml-4 text-font font-medium truncate">
                {item.price}
              </span>
            </div>
            {/* )} */}

            <div key={idx} className="flex items-center text-left">
              <span className="w-40 md:w-44 text-gray-700 shrink-0">
                Order date
              </span>
              <span className="mx-2 text-font">:</span>
              <span className="ml-4 text-font font-medium truncate">
                {item.orderdate}
              </span>
            </div>

            {!isCancelled && (
              <div key={idx} className="flex items-center text-left">
                <span className="w-40 md:w-44 text-gray-700 shrink-0">
                  Estimated delivery time
                </span>
                <span className="mx-2 text-font">:</span>
                <span className="ml-4 text-font font-medium truncate">
                  {item.estimateddeliverytime}
                </span>
              </div>
            )}

            {!isCancelled && (
              <div key={idx} className="flex items-center text-left">
                <span className="w-40 md:w-44 text-gray-700 shrink-0">
                  Cancellation
                </span>
                <span className="mx-2 text-font">:</span>
                <span className="ml-4 text-font font-medium truncate">
                  {item.cancellation}
                </span>
              </div>
            )}
          </>
        ))}
      </div>

      {/* Confimed 0r Cancelled Order */}
      <div className="mt-12">
        <p
          className={`w-full py-3.5 text-center  font-semibold text-[16px] transition-all 
            
            ${
              isCancelled
                ? " text-red-400"
                : currentStatus === true
                ? " text-secondary"
                : " text-red-400"
            }`}
        >
          {isCancelled
            ? "The Order has been cancelled"
            : currentStatus === true
            ? "Confirmed order"
            : "Rejected order"}
        </p>
      </div>
    </div>
  );
};

export default DetailOrder;
