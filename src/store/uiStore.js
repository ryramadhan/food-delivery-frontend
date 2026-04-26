import { create } from 'zustand'; export const useUiStore = create((set) => ({ isCartOpen: false, toggleCart: () => set((s) => ({ isCartOpen: !s.isCartOpen })) }));
