import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface CartStore {
  cartItems: CartItem[];
  addToCart: (productId: number, quantity: number) => void;
  increaseQuantity: (id: number, quantity: number) => void;
  decreaseQuantity: (id: number) => void;
  removeCartItem: (id: number) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      cartItems: [],

      addToCart: (productId, qty) => {
        const quantity = get().cartItems.find(
          (prev) => prev.productId === productId,
        )?.quantity;

        if (qty <= 0) return;

        if (quantity !== undefined && quantity >= qty) return;

        const items = {
          productId: productId,
          quantity: 1,
        };

        const check = get().cartItems.find(
          (prev) => prev.productId === productId,
        )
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

      increaseQuantity: (id, stock) => {
        const target = get().cartItems.find((prev) => prev.productId === id);

        if (target === undefined) return;

        if (target.quantity >= stock) return;

        set((state) => ({
          cartItems: state.cartItems.map((prev) =>
            prev.productId === id
              ? { ...prev, quantity: prev.quantity + 1 }
              : prev,
          ),
        }));
      },

      decreaseQuantity: (id) => {
        const target = get().cartItems.find((prev) => prev.productId === id);

        if (target === undefined) return;

        if (target.quantity <= 1) return;

        set((state) => ({
          cartItems: state.cartItems.map((prev) =>
            prev.productId === id
              ? { ...prev, quantity: prev.quantity - 1 }
              : prev,
          ),
        }));
      },

      removeCartItem: (id) => {
        const newCartItems = get().cartItems.filter(
          (prev) => prev.productId !== id,
        );

        set(() => ({
          cartItems: newCartItems,
        }));
      },
    }),
    {
      name: "study-cart",
      partialize: (state) => ({
        cartItems: state.cartItems,
      }),
    },
  ),
);
