import { assets } from "../assets/assets.js";

export const getOrderDetail = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [
    {
      //order detail
      img: assets.user_5,
      name: "Buyer Name",
      address: "13 street, Thamine township,Yangon",
      phoneNumber: "09123456789",
      orderitem: "table",
      price: 1200,
      orderdate: "06 September 2025",
      estimateddeliverytime: "Within 3 or 5 days",
      cancellation: "can be cancel within [24 hr]",
    },
  ];
};
//orderList
export const getOrderList = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [
    { id: 1, name: "Buyer", item: "Table", status: true, time: "10 mins ago" },
    { id: 2, name: "Buyer", item: "Table", status: false, time: "10 mins ago" },
    { id: 3, name: "Buyer", item: "Table", status: true, time: "10 mins ago" },
    { id: 4, name: "Buyer", item: "Table", status: false, time: "10 mins ago" },
    { id: 5, name: "Buyer", item: "Table", status: true, time: "10 mins ago" },
    { id: 6, name: "Buyer", item: "Table", status: false, time: "10 mins ago" },
  ];
};
