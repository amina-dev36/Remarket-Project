import React, { useEffect, useRef, useState } from "react";
import { useNavigate, NavLink, Link } from "react-router-dom";
import AppLogo from "../ui/AppLogo";
import { Icon } from "@iconify/react";
import { assets } from "../../assets/assets.js";
import { useAuth } from "../../context/AuthContext.jsx";

const Navbar = ({ onProfileClick, onVerifyClick, onNewOrderClick }) => {
  const { logout, user } = useAuth();

  const navigate = useNavigate();
  const [profileClick, setProfileClick] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const menuRef = useRef(null);

  const userImage = user?.seller_image?.[0] || assets.user_placeholder;

  const navLinkStyle = ({ isActive }) =>
    `flex items-center justify-center gap-[5px] py-[10px] px-[12px] rounded-[10px] transition-all ${
      isActive ? "bg-primary" : ""
    }`;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setProfileClick(false);
        setIsDrawerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleProfile = () => {
    setIsDrawerOpen(false); // Close Hamburger
    setProfileClick(!profileClick);
  };

  const toggleDrawer = () => {
    setProfileClick(false); // Close Profile
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <nav className="relative bg-white px-[12px] py-[10px] my-[12px] rounded-[12px] flex items-center justify-between shadow-sm z-50">
      <div className="flex-shrink-0">
        <Link to={"/"}>
          <AppLogo />
        </Link>
      </div>

      <div className="flex items-center text-sm gap-2 sm:gap-10 md:gap-[48px]">
        <NavLink to="/market-place" end className={navLinkStyle}>
          <Icon icon="mdi:post" className="text-secondary text-lg md:text-lg" />
          <span className="text-secondary font-semibold hidden md:inline">
            Post
          </span>
        </NavLink>
        <NavLink to="/market-place/ordered-post" className={navLinkStyle}>
          <Icon
            icon="material-symbols:box-rounded"
            className="text-secondary text-lg md:text-lg"
          />
          <span className="text-secondary font-semibold hidden md:inline">
            Ordered Post
          </span>
        </NavLink>
        <NavLink to="/market-place/cancelled-post" className={navLinkStyle}>
          <Icon
            icon="mage:box-cross-fill"
            className="text-secondary text-lg md:text-lg"
          />
          <span className="text-secondary font-semibold hidden md:inline">
            Cancelled Post
          </span>
        </NavLink>
      </div>

      {/* SHARED REF CONTAINER: Wraps both dropdowns */}
      <div className="flex items-center gap-4" ref={menuRef}>
        {/* Profile Dropdown Section */}
        <div className="relative">
          <div
            className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 cursor-pointer"
            onClick={toggleProfile}
          >
            <img
              src={userImage}
              alt="user"
              className="w-full h-full object-cover"
            />
          </div>

          {profileClick && (
            <div className="absolute right-0 mt-1 w-[135px] bg-primary rounded-b-lg rounded-tl-lg shadow-md z-50 p-1">
              <button
                onClick={() => {
                  setProfileClick(false);
                  onProfileClick();
                }}
                className="w-full flex items-center gap-2 text-secondary text-xs font-text hover:bg-secondary hover:text-white cursor-pointer rounded-b-lg rounded-tl-lg p-1"
              >
                <Icon icon="iconamoon:profile-light" className="text-xs" />
                Profile
              </button>
              <button
                onClick={() => {
                  setProfileClick(false);
                  logout();
                  navigate("/auth/login");
                }}
                className="w-full flex items-center gap-2 text-xs font-text text-secondary hover:bg-secondary hover:text-white cursor-pointer rounded-b-lg rounded-tl-lg p-1"
              >
                <Icon
                  icon="material-symbols:logout-rounded"
                  className="text-xs"
                />
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Hamburger Dropdown Section */}
        <div className="relative md:hidden">
          <div className="md:hidden flex items-center">
            <Icon
              icon="material-symbols:menu"
              className="text-4xl text-gray cursor-pointer hover:bg-primary rounded-md p-1"
              onClick={toggleDrawer}
            />
          </div>

          {isDrawerOpen && (
            <div className="absolute right-0 mt-1 w-[135px] bg-primary rounded-b-lg rounded-tl-lg shadow-md z-50 p-1">
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  onVerifyClick();
                }}
                className="w-full flex items-center gap-2 text-secondary text-sm hover:bg-secondary hover:text-white cursor-pointer rounded-b-lg rounded-tl-lg p-1"
              >
                <Icon icon="lucide:badge-check" className="text-sm" />
                Verification
              </button>
              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  onNewOrderClick();
                }}
                className="w-full flex items-center gap-2 text-sm text-secondary hover:bg-secondary hover:text-white cursor-pointer rounded-b-lg rounded-tl-lg p-1"
              >
                <Icon
                  icon="material-symbols:shopping-cart-outline"
                  className="text-sm"
                />
                New Orders
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
