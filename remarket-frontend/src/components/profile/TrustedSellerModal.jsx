import React, { useState } from "react";
import { Icon } from "@iconify/react";
import Button from "../ui/Button";
import { updateProfile } from "../../api/userService.js";

const TrustedSellerModal = ({ isOpen, onClose, onConfirm, token }) => {
  const [step, setStep] = useState(1);
  const [address, setAddress] = useState("");
  const [house, setHouse] = useState("");
  const [socialLink, setSocialLink] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fullAddress = `${house}, ${address}`;

      const userData = {
        address: fullAddress,
        social_link: socialLink,
      };

      const response = await updateProfile(userData, token);

      console.log("Profile updated:", response);

      onConfirm({
        address: fullAddress,
        social_link: socialLink,
      });
      setStep(2);
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="inset-0 fixed p-4 backdrop-brightness-50 z-[100] flex items-center justify-center">
      <div className="bg-white w-full max-w-[354px] min-h-[369px] h-auto rounded-[12px] shadow-sm relative p-4 md:p-[18px]">
        {step === 1 ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 cursor-pointer z-10"
            >
              <Icon
                icon="mdi:cross-circle"
                className="text-secondary text-xl"
              />
            </button>

            <h2 className="text-gray font-semibold pr-8 text-base">
              Trusted Seller Verification Form
            </h2>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-gray text-sm">Current Address</label>
                <input
                  type="text"
                  required
                  placeholder="Region/State"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="rounded-[12px] outline-none border border-secondary w-full text-gray p-2.5 text-sm"
                />
                <textarea
                  placeholder="House No./Street/Ward/Township"
                  required
                  value={house}
                  onChange={(e) => setHouse(e.target.value)}
                  className="rounded-[12px] outline-none border border-secondary w-full text-gray p-2.5 text-sm h-[80px] md:h-[93px] resize-none"
                ></textarea>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-gray text-sm">Social media Link</label>
                <div className="relative">
                  <Icon
                    icon="solar:link-bold"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-lg"
                  />
                  <input
                    required
                    type="text"
                    placeholder="https://..."
                    value={socialLink}
                    onChange={(e) => setSocialLink(e.target.value)}
                    className="rounded-[12px] outline-none border border-secondary w-full text-gray py-2.5 pl-10 pr-3 text-sm"
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full mt-2 hover:bg-white">
              Submit
            </Button>
          </form>
        ) : (
          <div className="flex flex-col items-center text-center justify-center py-8 md:py-[60px] gap-4">
            <div className="flex items-center justify-center rounded-[12px] w-full max-w-[225px] h-[40px] border-[0.5px] border-secondary gap-1.5">
              <p className="text-secondary font-semibold text-sm">
                Trusted Seller
              </p>
              <Icon
                icon="lucide:badge-check"
                className="text-secondary text-lg"
              />
            </div>

            <p className="text-gray font-semibold text-sm leading-snug px-2">
              Congratulation you got trusted seller badge. Skyrocket your sales
              starting today!
            </p>

            <Button
              onClick={() => {
                onConfirm(true);
                setStep(1);
                onClose();
              }}
              className="w-full mt-4 hover:bg-white"
            >
              Done
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrustedSellerModal;
