import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { useAuth } from "../context/AuthContext";
import { assets } from "../assets/assets.js";
import Loading from "../components/ui/Loading.jsx";
import { updateProfile } from "../api/userService.js";
import { toast } from "react-toastify";

const DEFAULT_IMAGE = assets.user_placeholder;

const Profile = ({ onClose, onUpdateSuccess }) => {
  const { user, token, updateUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [isAddingPhone, setIsAddingPhone] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [profileImage, setProfileImage] = useState(null);

  // form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone1, setPhone1] = useState("");
  const [phone2, setPhone2] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.userName || "");
      setEmail(user.email || "");

      if (Array.isArray(user.phoneNo)) {
        setPhone1(user.phoneNo[0] || "");
        setPhone2(user.phoneNo[1] || "");
        if (user.phoneNo[1]) setIsAddingPhone(true);
      } else {
        setPhone1(user.phoneNo || "");
      }
      if (user.seller_image && user.seller_image[0]) {
        setProfileImage(user.seller_image[0]);
      }
    }
  }, [user]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await updateProfile(
        { name, email, phone1, phone2, selectedFile },
        token,
      );

      if (result.success) {
        updateUser(result.data.profile);
        if(onUpdateSuccess) await onUpdateSuccess();
        toast.success("Profile updated successfully!");
        setTimeout(() => {
          onClose?.();
        }, 500);
      }
    } catch (error) {
      console.error("Update failed", error);
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    const phoneNumbers = [phone1, phone2].filter((num) => num.trim() !== "");
    formData.append("phone_number", JSON.stringify(phoneNumbers));
  };

  const inputClass =
    "w-full h-10 rounded-xl bg-gray-100 px-3 text-gray-700 focus:outline-none";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
      onClick={() => onClose?.()}
    >
      <div
        className="relative w-full max-w-[459px] h-auto max-h-screen overflow-y-auto rounded-[12px] bg-white p-8 sm:p-10 shadow-2xl flex flex-col justify-between transform scale-[0.85] sm:scale-100 transition-transform no-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onClose?.()}
          className="absolute right-4 top-4 sm:right-6 sm:top-6 flex h-7 w-7 text-gray-400 items-center justify-center rounded-full hover:text-gray-600 transition-colors"
        >
          {/* <Icon icon="heroicons:x-mark" className="w-4 h-4" /> */}
          <Icon
            icon="mdi:cross-circle"
            className="text-secondary text-2xl mt-[4px]"
          />
        </button>

        <h2
          className="mb-6 text-xl sm:text-2xl font-bold text-black"
          style={{ fontFamily: "Roboto" }}
        >
          Profile
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col items-center">
          {/* Profile Image Section */}
          <div className="mb-6 flex w-full items-center gap-4">
            <img
              src={profileImage}
              alt="Profile"
              className="h-20 w-20 rounded-full border border-gray-100 object-cover"
            />
            <div className="flex flex-wrap gap-2">
              {" "}
              {/* Use flex-wrap here for very small mobile screens */}
              <input
                type="file"
                id="fileInput"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />
              <label
                htmlFor="fileInput"
                className="flex h-9 items-center gap-2 rounded-lg bg-[#8B6B4D] px-3 text-xs font-medium text-white hover:bg-[#725636] cursor-pointer"
              >
                <Icon icon="heroicons:pencil" className="w-4 h-4" />
                Upload
              </label>
              {profileImage !== DEFAULT_IMAGE && (
                <button
                  type="button"
                  onClick={() => {
                    setProfileImage(DEFAULT_IMAGE);
                    setSelectedFile(null);
                  }}
                  className="flex h-9 items-center gap-2 rounded-lg bg-[#8B6B4D] px-3 text-xs font-medium text-white"
                >
                  <Icon icon="heroicons:trash" className="w-4 h-4" />
                  Remove
                </button>
              )}
            </div>
          </div>

          {/* Name & Email */}
          <div className="mb-4 w-full text-left">
            <label className="mb-1 block text-sm font-semibold text-gray-700 text-left w-full">
              Name
            </label>
            <input
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="mb-4 w-full text-left">
            <label className="mb-1 block text-sm font-semibold text-gray-700">
              Email
            </label>
            <input
              className={inputClass}
              value={email}
              readOnly
              disabled
              onChange={(e) => setEmail(e.target.value)}
            />
            <p className="mt-1 text-[10px] text-red-500">
              Email cannot be changed for security reasons.
            </p>
          </div>

          {/* Phone Numbers*/}
          <div className="mb-10 w-full">
            <label className="mb-1 block text-sm font-semibold text-gray-700">
              Phone No
            </label>
            <div className="flex gap-2 w-full">
              <input
                className="h-10 w-1/2 rounded-xl bg-gray-100 px-3 text-gray-700 focus:outline-none"
                value={phone1}
                onChange={(e) => setPhone1(e.target.value)}
              />

              {isAddingPhone || phone2 ? (
                <div className="relative flex-1 h-10">
                  <input
                    autoFocus
                    className="h-full w-full rounded-xl bg-gray-100 px-3 pr-8 text-gray-700 focus:outline-none"
                    value={phone2}
                    onChange={(e) => setPhone2(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setPhone2("");
                      setIsAddingPhone(false);
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    <Icon icon="heroicons:x-mark" className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAddingPhone(true)}
                  className="flex flex-1 h-10 items-center justify-center gap-2 rounded-xl bg-[#8B6B4D] text-xs font-medium text-white"
                >
                  <Icon icon="heroicons:plus" className="w-4 h-4" />
                  Add phone number
                </button>
              )}
            </div>
          </div>

          {/* Save Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 rounded-xl bg-[#8B6B4D] font-medium text-white shadow-md active:scale-[0.98] hover:bg-[#725636] items-center flex items-center justify-center"
          >
            {loading ? <Loading /> : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
