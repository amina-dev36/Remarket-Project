import React from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets.js";

const NewOrderCard = ({
  name,
  time,
  description,
  orderedAt,
  images = [],
  onSelect,
  isRead,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    onSelect();
    navigate("/market-place/post");
  };

  return (
    <div
      onClick={handleClick}
      className="bg-white p-[12px] rounded-[12px] cursor-pointer mb-[24px] h-[312px] shadow-lg"
    >
      <div className="flex items-center gap-[8px]">
        <img src={assets.user_5} alt="" />
        <div className="flex flex-col text-gray mb-[10px]  gap-[2px] text-[10px]">
          <h4 className="font-semibold truncate ">{name}</h4>
        </div>

        {!isRead && (
          <div className="ml-auto mb-4 w-2 h-2 bg-green-500 rounded-full"></div>
        )}
      </div>

      <div className="py-[10px]">
        <p className="text-black text-[12px] font-text lg:text-[12px] leading-relaxed line-clamp-3">
          {description}
        </p>
      </div>

      <div className="flex justify-between items-center text-gray text-[8px] lg:text-[10px] font-semibold my-3 gap-2 lg:gap-0">
        <button className="hover:underline cursor-pointer truncate">
          See Detail
        </button>
        <span className="truncate">Ordered {orderedAt}</span>
      </div>

      <div className="flex gap-1 lg:gap-2 w-full">
        {images?.map((img, index) => (
          <div key={index} className="w-[124.5px] h-[130px] rounded-[12px]">
            <img
              src={img}
              alt="order-item"
              className="w-full h-full object-cover rounded-[12px]"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewOrderCard;
