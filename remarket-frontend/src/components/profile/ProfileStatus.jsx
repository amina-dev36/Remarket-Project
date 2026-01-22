import React, { useState } from "react";
import { assets } from "../../assets/assets.js";
import { Icon } from "@iconify/react";
import PostCard from "../marketplace/PostCard.jsx";
import TrustedSellerModal from "./TrustedSellerModal.jsx";

const ProfileStatus = ({ data, onVerifyClick, isTrusted, onOpenProfile }) => {
  const { name, phone, address, link, perfomance } = data;

  return (
    <div className="bg-light px-4 py-4 w-full md:max-w-[320px] rounded-[12px] h-fit shadow-sm">
      {/* Header Section */}
      <div
        className="flex items-center justify-between gap-2 w-full cursor-pointer"
        onClick={onOpenProfile}
      >
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={assets.user_4}
            alt="User Profile"
            className="w-8 h-8 shrink-0"
          />
          <h3
            className="text-gray font-bold text-[14px] truncate"
            style={{ font: "Roboto" }}
          >
            {name}
          </h3>
        </div>

        <div className="shrink-0">
          {isTrusted ? (
            <div className="flex items-center border border-secondary rounded-[6px] px-2 py-1 gap-1">
              <p
                className="text-secondary text-[14px] whitespace-nowrap"
                style={{ font: "Roboto" }}
              >
                Verified Seller
              </p>
              <Icon
                icon="lucide:badge-check"
                className="text-secondary text-base"
              />
            </div>
          ) : (
            <div
              onClick={(e) => {
                e.stopPropagation();
                onVerifyClick();
              }}
              className="bg-secondary flex items-center rounded-[6px] px-2 py-1 gap-1 cursor-pointer"
            >
              <p
                className="text-primary text-[14px] whitespace-nowrap"
                style={{ font: "Roboto" }}
              >
                Verify Now!
              </p>
              <Icon
                icon="lucide:badge-check"
                className="text-primary text-base"
              />
            </div>
          )}
        </div>
      </div>

      <div className="my-6 space-y-3">
        {/* condition */}
        {isTrusted && (
          <>
            <div className="min-w-0">
              <h4
                className="text-gray font-bold text-[14px] "
                style={{ font: "Roboto" }}
              >
                Address
              </h4>
              <p
                className="text-black text-[12px] break-words"
                style={{ font: "Roboto Serif" }}
              >
                {address}
              </p>
            </div>
            <div className="min-w-0">
              <h4
                className="text-gray font-bold text-[14px]"
                style={{ font: "Roboto" }}
              >
                Social Media link
              </h4>
              <p
                className="text-black text-xs truncate"
                style={{ font: "Roboto Serif" }}
              >
                {link}
              </p>
            </div>
          </>
        )}

        <div className="min-w-0">
          <h4
            className="text-gray font-bold text-[14px] "
            style={{ font: "Roboto" }}
          >
            Contact
          </h4>
          <p className="text-black text-xs" style={{ font: "Roboto Serif" }}>
            {phone}
          </p>
        </div>
      </div>

      <hr className="border-gray" />

      <div className="mt-4" style={{ font: "Roboto" }}>
        <h4 className="text-gray text-[14px] font-bold  mb-3">
          Shop Performance
        </h4>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white  p-2 rounded-lg flex flex-col items-center justify-center shadow-sm">
            <p className="text-gray text-[12px] font-bold">Sold</p>
            <p className="text-black font-bold text-[17px]">
              {perfomance.sold}
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg flex flex-col items-center justify-center shadow-sm">
            <p className="text-gray text-[12px] font-bold">Ordered</p>
            <p className="text-black font-bold text-[17px]">
              {perfomance.ordered}
            </p>
          </div>
          <div className="bg-white p-2 rounded-lg flex flex-col items-center justify-center shadow-sm">
            <p className="text-gray text-[12px] font-bold">Cancel</p>
            <p className="text-black font-bold text-[17px]">
              {perfomance.cancelled}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileStatus;
