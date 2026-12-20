import { create } from "zustand";

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface CartStore {
  cartItems: CartItem[];
  addToCart: (productId: number, quantity: number) => void;
}

export const useCartStore = create<CartStore>()((set, get) => ({
  cartItems: [],

  addToCart: (productId, qty) => {
    if (
      get().cartItems.find((prev) => prev.productId)?.quantity === qty ||
      qty === 0
    )
      return;

    const items = {
      productId: productId,
      quantity: 1,
    };

    const check = get().cartItems.find((prev) => prev.productId === productId)
      ? true
      : false;

    set((state) => ({
      cartItems: check
        ? get().cartItems.map((prev) =>
            prev.productId === productId
              ? { ...prev, quantity: prev.quantity + 1 }
              : prev,
          )
        : [...state.cartItems, items],
    }));
  },
}));
