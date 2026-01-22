import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import ProfileStatus from "../profile/ProfileStatus";
import { getProfileStatus } from "../../api/userService.js";
import { getNewOrders } from "../../api/orderService.js";
import NewOrderCard from "../marketplace/NewOrderCard.jsx";
import TrustedSellerModal from "../profile/TrustedSellerModal.jsx";
import Profile from "../../pages/Profile.jsx";
import MobileModal from "../ui/MobileModal.jsx";

const MainLayout = () => {
  const [openProfile, setOpenProfile] = useState(false);
  const [userData, setUserData] = useState(null);
  const [newOrders, setNewOrders] = useState([]);
  const [isTrusted, setIsTrusted] = useState(false);
  const [isTrustedModalOpen, setIsTrustedModalOpen] = useState(false);
  const [isMobileVerifyOpen, setIsMobileVerifyOpen] = useState(false);
  const [isMobileNewOrderOpen, setIsMobileNewOrderOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleVerificationSuccess = () => {
    setIsTrusted(true);
    setIsTrustedModalOpen(false);
  };

  const handleNewOrderSelect = (selectedOrder) => {
    setSelectedOrder(selectedOrder);
    setNewOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === selectedOrder.id ? { ...order, isRead: true } : order
      )
    );
  };

  useEffect(() => {
    getProfileStatus().then((data) => setUserData(data));
    getNewOrders().then((data) => setNewOrders(data));
  }, []);

  return (
    <div className="min-h-screen px-4 md:px-6 max-w-[1440px] mx-auto">

      <Navbar onProfileClick={() => setOpenProfile(true)} onVerifyClick={() => setIsMobileVerifyOpen(true)} onNewOrderClick={() => setIsMobileNewOrderOpen(true)} /> {/* merged prop */}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 mt-6">
        <aside className="hidden md:block md:col-span-3 lg:col-span-3">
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

        <aside className="hidden md:block md:col-span-3 lg:col-span-3">
          <div className="bg-light w-full h-[530px] flex flex-col gap-6 py-4 px-3 rounded-xl">
            <h4 className="font-semibold text-gray">New Order</h4>
            <hr className="text-gray border-t" />
            <div className="overflow-y-auto no-scrollbar flex-1 rounded-lg">
              {newOrders.map((order) => (
                <NewOrderCard
                  key={order.id}
                  name={order.name}
                  time={order.time}
                  orderedAt={order.orderedAt}
                  description={order.description}
                  images={order.images}
                  isRead={order.isRead}
                  onSelect={() => handleNewOrderSelect(order)}
                />
              ))}
            </div>
          </div>
        </aside>
      </div>

      {isMobileVerifyOpen && (
        <MobileModal isOpen={isMobileVerifyOpen} onClose={() => setIsMobileVerifyOpen(false)} title="Verification Status">
          <ProfileStatus
            data={userData}
            isTrusted={isTrusted}
            onVerifyClick={() => {
              setIsMobileVerifyOpen(false); // Hide this modal
              setIsTrustedModalOpen(true);  // Open the next one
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
            {newOrders.map((order) => (
              <NewOrderCard
                key={order.id}
                {...order}
                onSelect={() => {
                  handleNewOrderSelect(order);
                  setIsMobileNewOrderOpen(false);
                }}
              />
            ))}
          </div>
        </MobileModal>
      )}

      {openProfile && (
        <Profile onClose={() => setOpenProfile(false)} />
      )}

      <TrustedSellerModal
        isOpen={isTrustedModalOpen}
        onClose={() => setIsTrustedModalOpen(false)}
        onConfirm={handleVerificationSuccess}
      />
    </div>
  );
};

export default MainLayout;
