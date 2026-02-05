import { create } from "zustand";

const useOrderStore = create((set) => ({
  orders: [],
  currentPage: 1,
  hasNextPage: true,

  setOrders: (newOrders, pagination) =>
    set((state) => ({
      orders:
        pagination.page === 1 ? newOrders : [...state.orders, ...newOrders],
      currentPage: pagination.page,
      hasNextPage: pagination.hasNextPage,
    })),

  markAsReadLocally: (orderId) =>
    set((state) => ({
      orders: state.orders.map((o) =>
        o.id === orderId ? { ...o, isRead: true } : o,
      ),
    })),

  removeOrder: (orderId) =>
    set((state) => ({
      orders: state.orders.filter((o) => o.id !== orderId),
    })),
}));

export default useOrderStore;
