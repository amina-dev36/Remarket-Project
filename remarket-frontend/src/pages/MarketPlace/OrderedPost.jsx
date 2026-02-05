import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import OrderListCard from "../../components/marketplace/OrderListCard.jsx";
import DetailOrder from "../../components/marketplace/DetailOrder.jsx";
import { getSellerOrders } from "../../api/orderService.js";
import Loading from "../../components/ui/Loading.jsx";

const OrderedPost = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const res = await getSellerOrders({
        status: "confirm,reject",
        page: 1,
      });
      setOrders(res.orders);
    } catch (err) {
      console.error("Failed to load orders:", err);
    } finally {
      setLoading(false);
    }
  };

  // Empty state for no confirmed/rejected orders
  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 space-y-2">
      <Icon icon="mdi:clipboard-text-off-outline" className="w-16 h-16" />
      <p className="text-lg font-semibold">No Confirmed or Rejected Orders Yet</p>
      <p className="text-sm">
        Once a buyer’s order is confirmed or rejected, it will appear here.
      </p>
    </div>
  );

  return (
    <div className="flex-1 min-w-0">
      {!selectedOrder ? (
        loading ? (
          <div className="flex justify-center items-center h-full">
            <Loading />
          </div>
        ) : orders.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="w-full h-full max-h-[550px] font-text pr-3 space-y-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {orders.map((order) => (
              <OrderListCard
                key={order.id}
                order={order}
                handleOrderClick={setSelectedOrder}
              />
            ))}
          </div>
        )
      ) : (
        <DetailOrder
          order={selectedOrder}
          closeDetail={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
};

export default OrderedPost;
