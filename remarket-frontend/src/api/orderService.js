import apiClient from "./apiClient.js";

export const getSellerOrders = async ({
  status = "pending",
  page = 1,
  limit = 10,
}) => {
  try {
    const response = await apiClient.get(`/orders?status=${status}&page=${page}&limit=${limit}`);

    const formattedOrders = response.data.data.map((order) => ({
      id: order.order_id,
      name: order.buyer_details?.buyer_name || "Unknown Buyer",
      phone: order.buyer_details?.buyer_phone,
      address: order.buyer_details?.buyer_address || "Address isn't provided",
      price: order.price,
      status: order.order_status,
      item: order.post_details.item_name || "Deleted Item",
      description: order.post_details.description || "",
      images: order.post_details.post_images || [],
      orderedAt: order.ordered_at,
      isRead: order.is_read,
    }));

    return {
      orders: formattedOrders,
      pagination: response.data.pagination,
    };
  } catch (error) {
    console.error("Order Fetch Error:", error);
    return { orders: [], pagination: { hasNextPage: false, page: 1 } };
  }
};

export const markOrderAsRead = async (orderId) => {
  try {
    const response = await apiClient.patch(`/orders/${orderId}`);
    return response.data;
  } catch (error) {
    console.error("Error marking order as read:", error);
    throw error;
  }
};

export const updateOrderStatus = async (orderId, status) => {
  try {
    const response = await apiClient.patch(`/orders/${orderId}/status`, {
      order_status: status,
    });

    return response.data;
  } catch (error) {
    console.error("Status Update Error:", error);
  }
};
