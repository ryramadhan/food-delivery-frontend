import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  restaurantId: null,

  setItems: (cartItems = []) =>
    set(() => {
      const mappedItems = cartItems.map((item) => ({
        cartItemId: item.id,
        menuId: item.menuId,
        restaurantId: item.menu?.restaurantId || null,
        restaurantName: item.menu?.restaurant?.name || 'Restoran',
        name: item.menu?.name || '',
        price: item.menu?.price || 0,
        quantity: item.qty,
        stock: item.menu?.stock ?? 0,
        available: item.menu?.available ?? false,
        photo: item.menu?.photo || null
      }));
      return {
        items: mappedItems
      };
    }),

  clearCart: () => set({ items: [] }),

  addItemOptimistic: (menuItem, quantity = 1) =>
    set((state) => {
      const existingIndex = state.items.findIndex((item) => item.menuId === menuItem.id);
      let newItems;
      if (existingIndex >= 0) {
        newItems = state.items.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        const newItem = {
          cartItemId: `temp-${Date.now()}`,
          menuId: menuItem.id,
          restaurantId: menuItem.restaurantId || null,
          restaurantName: menuItem.restaurant?.name || 'Restoran',
          name: menuItem.name || '',
          price: menuItem.price || 0,
          quantity,
          stock: menuItem.stock ?? 0,
          available: menuItem.isAvailable ?? true,
          photo: menuItem.photo || null
        };
        newItems = [...state.items, newItem];
      }
      return { items: newItems };
    }),

  getTotalPrice: () => {
    const state = useCartStore.getState();
    return state.items.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  getGroupedItems: () => {
    const state = useCartStore.getState();
    const grouped = state.items.reduce((acc, item) => {
      const restaurantId = item.restaurantId || 'unknown';
      if (!acc[restaurantId]) {
        acc[restaurantId] = {
          restaurantId,
          restaurantName: item.restaurantName || 'Restoran',
          items: [],
          subtotal: 0
        };
      }
      acc[restaurantId].items.push(item);
      acc[restaurantId].subtotal += item.price * item.quantity;
      return acc;
    }, {});
    return Object.values(grouped);
  },

  getRestaurantCount: () => {
    const state = useCartStore.getState();
    return new Set(state.items.map((item) => item.restaurantId).filter(Boolean)).size;
  }
}));
