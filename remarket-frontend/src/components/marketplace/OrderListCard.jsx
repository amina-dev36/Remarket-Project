import React from "react";
import { assets } from "../../assets/assets.js";
import { Icon } from "@iconify/react";

const OrderListCard = ({ order, handleOrderClick, mode }) => {
  const isCancelled = mode === "cancelled";
  return (
    <div
      key={order.id}
      onClick={() => handleOrderClick(order.status)}
      className="relative flex items-center left-[6px] justify-between p-4 bg-white rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all h-[85px] "
      style={{ fontFamily: "Roboto-serif" }}
    >
      {/* orderList - First Block */}
      <div className="flex items-center gap-4 w-[330px] h-[55px] ">
        <img
          src={assets.user_5}
          className="w-11 h-11 rounded-full object-cover"
          alt="buyerProfile"
        />
        <div className="pr-8 text-xs">
          <p className=" md:text-[12px] font-semibold text-gray-800 leading-tight">
            {isCancelled
              ? `${order.name} has cancelled the ${order.item} Order`
              : `${order.name} has ordered ${
                  order.status === true ? "confirm" : "reject"
                } ${order.item}`}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <span
              className={`rounded-sm  font-medium flex items-center gap-1 ${
                isCancelled
                  ? "text-red-500"
                  : order.status === true
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              <span className="rounded-sm ">
                <Icon
                  icon={
                    isCancelled
                      ? "mage:box-cross-fill"
                      : order.status === true
                      ? "material-symbols:check-box"
                      : "mdi:box-off"
                  }
                  className="w-[18px] h-[18px] "
                  color={
                    isCancelled || order.status === false
                      ? "bg-red-500"
                      : "bg-green-500"
                  }
                />
              </span>

              {isCancelled
                ? "Cancelled Order"
                : order.status === true
                ? "Confirmed Order"
                : "Rejected Order"}
            </span>
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">{order.time}</p>
        </div>{" "}
      </div>{" "}
      {/* OrderListImg */}
      <div className="w-[60px] h-[60px] shrink-0 ml-[9px] hidden lg:block ">
        <img
          src={assets.product_2}
          className="w-full h-full mix-blend-multiply relative -top-0.5 rounded-xl"
          alt="item"
        />
      </div>
    </div>
  );
};

export default OrderListCard;
