import React, { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import OrderListCard from "../../components/marketplace/OrderListCard.jsx";
import DetailOrder from "../../components/marketplace/DetailOrder.jsx";
import { getOrderDetail } from "../../api/detailOrderService.js";
import { getOrderList } from "../../api/detailOrderService.js";

const OrderedPost = () => {
  const [viewMode, setViewMode] = useState("list");
  const [currentStatus, setCurrentStatus] = useState("pending");
  const [data, setdata] = useState([]);
  const [dataList, setDataList] = useState([]);

  const handleOrderClick = (status) => {
    setCurrentStatus(status);
    setViewMode("detail");
  };

  const closeDetail = () => setViewMode("list");

  useEffect(() => {
    getOrderDetail().then((data) => setdata(data));
    getOrderList().then((dataList) => setDataList(dataList));
  }, []);

  // List
  const ListView = () => (
    <div
      className="w-full h-full max-h-[550px] font-text  pr-3  space-y-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      
      
    >
      {dataList.map((order, index) => (
        <OrderListCard
          key={index}
          order={order}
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
          data={data}
          currentStatus={currentStatus}
          closeDetail={closeDetail}
        />
      )}
    </div>
  );
};

export default OrderedPost;
