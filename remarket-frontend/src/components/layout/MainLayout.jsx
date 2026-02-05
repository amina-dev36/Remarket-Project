import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ProfileStatus from "../profile/ProfileStatus";
import { getProfileStatus } from "../../api/userService.js";
import { getSellerOrders } from "../../api/orderService.js";
import NewOrderCard from "../marketplace/NewOrderCard.jsx";
import TrustedSellerModal from "../profile/TrustedSellerModal.jsx";
import Profile from "../../pages/Profile.jsx";
import MobileModal from "../ui/MobileModal.jsx";
import useOrderStore from "../../store/useOrderStore.js";
import { useAuth } from "../../context/AuthContext.jsx";

const MainLayout = () => {
  const [openProfile, setOpenProfile] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isTrusted, setIsTrusted] = useState(false);
  const [isTrustedModalOpen, setIsTrustedModalOpen] = useState(false);
  const [isMobileVerifyOpen, setIsMobileVerifyOpen] = useState(false);
  const [isMobileNewOrderOpen, setIsMobileNewOrderOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // zuatand
  const { orders, setOrders, markAsReadLocally, currentPage, hasNextPage } =
    useOrderStore();
  const { user, token } = useAuth();

  const fetchOrders = async () => {
    try {
      const result = await getSellerOrders({
        status: "pending",
        page: 1,
      });

      setOrders(result.orders, result.pagination);
    } catch (error) {
      console.error("Error loading orders:", error);
    }
  };

  // fetching profile statistics
  const loadProfile = async () => {
    try {
      const data = await getProfileStatus();
      console.log("RELOADED PROFILE:", data);
      setUserData(data);
      setIsTrusted(data.profile?.is_verified || false);
    } catch (error) {
      console.error("Failed to load profile status:", error);
    }
  };

  useEffect(() => {
    loadProfile();
    fetchOrders(1);
  }, []);

  const handleLoadMore = () => {
    if (hasNextPage) {
      fetchOrders(currentPage + 1);
    }
  };

  const handleVerificationSuccess = async (newProfileData) => {
    setUserData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        seller_address: newProfileData.address,
        social_link: newProfileData.social_link,
      },
    }));
    setIsTrusted(true);
    await loadProfile();
    setIsTrustedModalOpen(false);
  };

  const handleNewOrderSelect = (selectedOrder) => {
    setSelectedOrder(selectedOrder);
  };

  return (
    <div className="h-screen flex flex-col max-w-[1440px] mx-auto px-4 md:px-6">
      <Navbar
        onProfileClick={() => setOpenProfile(true)}
        onVerifyClick={() => setIsMobileVerifyOpen(true)}
        onNewOrderClick={() => setIsMobileNewOrderOpen(true)}
      />{" "}
      {/* merged prop */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 mt-6 flex-1 min-h-0">
        <aside className="hidden md:block md:col-span-3 lg:col-span-3 h-full">
          {userData && (
            <ProfileStatus
              data={userData}
              isTrusted={isTrusted}
              onVerifyClick={() => setIsTrustedModalOpen(true)}
              onOpenProfile={() => setOpenProfile(true)}
            />
          )}
        </aside>

        <main className="col-span-1 md:col-span-6 lg:col-span-6 overflow-y-auto no-scrollbar">
          <Outlet
            context={{ userData, isTrusted, selectedOrder, setSelectedOrder }}
          />
        </main>

        <aside className="hidden md:block md:col-span-3 lg:col-span-3 h-full">
          <div className="bg-light w-full h-[530px] flex flex-col gap-6 py-4 px-3 rounded-xl">
            <h4 className="font-semibold text-gray">New Order</h4>
            <hr className="text-gray border-t" />
            <div className="overflow-y-auto no-scrollbar flex-1 rounded-lg">
              {orders && orders.length > 0 ? (
                <>
                  {orders.map((order) => (
                    <NewOrderCard
                      key={order.id}
                      {...order}
                      onSelect={() => handleNewOrderSelect(order)}
                    />
                  ))}
                  {/* Load more functionality */}
                  {hasNextPage && (
                    <button
                      onClick={handleLoadMore}
                      className="w-full py-2 text-[10px] text-secondary cursor-pointer font-medium"
                    >
                      Load More...
                    </button>
                  )}
                </>
              ) : (
                <p className="text-center text-xs text-gray-400 mt-10">
                  No orders yet
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
      {isMobileVerifyOpen && (
        <MobileModal
          isOpen={isMobileVerifyOpen}
          onClose={() => setIsMobileVerifyOpen(false)}
          title="Verification Status"
        >
          <ProfileStatus
            data={userData}
            isTrusted={isTrusted}
            onVerifyClick={() => {
              setIsMobileVerifyOpen(false); // Hide this modal
              setIsTrustedModalOpen(true); // Open the next one
            }}
          />
        </MobileModal>
      )}
      {isMobileNewOrderOpen && (
        <MobileModal
          isOpen={isMobileNewOrderOpen}
          onClose={() => setIsMobileNewOrderOpen(false)}
          title="New Orders"
        >
          <div className="flex flex-col gap-4">
            {orders && orders.length > 0 ? (
              <>
                {orders.map((order) => (
                  <NewOrderCard
                    key={order.id}
                    {...order}
                    onSelect={() => handleNewOrderSelect(order)}
                  />
                ))}
                {/* Load more functionality */}
                {hasNextPage && (
                  <button
                    onClick={handleLoadMore}
                    className="w-full py-2 text-[10px] text-blue-500 hover:text-blue-700 font-medium"
                  >
                    Load More...
                  </button>
                )}
              </>
            ) : (
              <p className="text-center text-xs text-gray-400 mt-10">
                No orders yet
              </p>
            )}
          </div>
        </MobileModal>
      )}
      {openProfile && (
        <Profile
          onClose={() => setOpenProfile(false)}
          onUpdateSuccess={loadProfile}
        />
      )}
      <TrustedSellerModal
        isOpen={isTrustedModalOpen}
        onClose={() => setIsTrustedModalOpen(false)}
        onConfirm={handleVerificationSuccess}
        token={token}
      />
    </div>
  );
};

export default MainLayout;
