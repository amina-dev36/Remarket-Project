import { assets } from "../assets/assets.js";

export const getCancelledOrderDetail = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [
    {
      //cancel detail
      img: assets.user_5,
      name: "Buyer Name",
      address: "13 street, Thamine township,Yangon",
      phoneNumber: "09123456789",
      orderitem: " chair",
      price: 1500,
      orderdate: "06 September 2025",
    },
  ];
};
//Cancell List
export const getCancelledOrderList = async () => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [
    { id: 1, name: "Buyer", item: "Chair", status: true, time: "10 mins ago" },
    { id: 2, name: "Buyer", item: "Chair", status: false, time: "10 mins ago" },
    { id: 3, name: "Buyer", item: "Chair", status: true, time: "10 mins ago" },
    { id: 4, name: "Buyer", item: "Chair", status: false, time: "10 mins ago" },
    { id: 5, name: "Buyer", item: "Chair", status: true, time: "10 mins ago" },
    { id: 6, name: "Buyer", item: "Chair", status: false, time: "10 mins ago" },
  ];
};
