import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import OrderListCard from "../../components/marketplace/OrderListCard.jsx";
import DetailOrder from "../../components/marketplace/DetailOrder.jsx";
import { getCancelledOrderDetail } from "../../api/cancelOrderService.js";
import { getCancelledOrderList } from "../../api/cancelOrderService.js";

const CancelledPost = () => {
  const [viewMode, setViewMode] = useState("list");
  const [currentStatus, setCurrentStatus] = useState("pending");
  const [canceldata, setcanceldata] = useState([]);
  const [canceldataList, setcancelDataList] = useState([]);

  const handleOrderClick = (status) => {
    setCurrentStatus(status);
    setViewMode("detail");
  };

  const closeDetail = () => setViewMode("list");

  useEffect(() => {
    getCancelledOrderDetail().then((res) => setcanceldata(res));
    getCancelledOrderList().then((res) => setcancelDataList(res));
  }, []);

  // List
  const ListView = () => (
    <div className="w-full h-full max-h-[550px] font-text   pr-3  space-y-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      {canceldataList &&
        canceldataList.map((order, index) => (
          <OrderListCard
            key={index}
            order={order}
            mode="cancelled"
            handleOrderClick={handleOrderClick}
          />
        ))}
    </div>
  );

  return (
    <div className="flex-1 min-w-0">
      {viewMode === "list" ? (
        <ListView />
      ) : (
        <DetailOrder
          canceldata={canceldata}
          mode="cancel"
          currentStatus={currentStatus}
          closeDetail={closeDetail}
        />
      )}
    </div>
  );
};

export default CancelledPost;
