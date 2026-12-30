import { create } from "zustand";

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

interface CartState {
  items: CartItem[];

  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (
    productId: string,
    quantity: number
  ) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],

  addItem: (newItem) =>
    set((state) => {
      const existing = state.items.find(
        (item) => item.productId === newItem.productId
      );

      if (existing) {
        return {
          items: state.items.map((item) =>
            item.productId === newItem.productId
              ? {
                  ...item,
                  quantity: item.quantity + newItem.quantity
                }
              : item
          )
        };
      }

      return {
        items: [...state.items, newItem]
      };
    }),

  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter(
        (item) => item.productId !== productId
      )
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity }
            : item
        )
        .filter((item) => item.quantity > 0)
    })),

  clearCart: () => set({ items: [] })
}));