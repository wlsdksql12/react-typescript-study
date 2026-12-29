import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface WishlistStore {
  wishlist: number[];
  add_Remove_Wishlist: (productId: number) => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      wishlist: [],

      add_Remove_Wishlist: (productId) => {
        if (!get().wishlist.includes(productId)) {
          return set((state) => ({
            wishlist: [...state.wishlist, productId],
          }));
        }

        return set(() => ({
          wishlist: get().wishlist.filter((prev) => prev !== productId),
        }));
      },
    }),
    {
      name: "study-wishlist",
      partialize: (state) => ({
        wishlist: state.wishlist,
      }),
    },
  ),
);
