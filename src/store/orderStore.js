import { create } from 'zustand';

export const useOrderStore = create((set, get) => ({
  orders: [],
  lastFetched: null,
  
  setOrders: (orders) => set({ 
    orders, 
    lastFetched: Date.now() 
  }),
  
  clearOrders: () => set({ orders: [], lastFetched: null }),
  
  // Cek apakah data masih fresh (kurang dari 5 menit)
  isFresh: () => {
    const { lastFetched } = get();
    if (!lastFetched) return false;
    return Date.now() - lastFetched < 5 * 60 * 1000; // 5 menit
  },
  
  getOrderById: (id) => {
    const { orders } = get();
    return orders.find(order => order.id === id);
  }
}));
