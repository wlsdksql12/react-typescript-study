import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MAX_COMPARE_COUNT } from "../component/compare/compareConstants";

interface CompareStore {
  productIds: number[];
  addRemoveProductIds: (id: number) => void;
  reset: () => void;
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      productIds: [],

      addRemoveProductIds: (id: number) => {
        if (get().productIds.includes(id)) {
          return set(() => ({
            productIds: get().productIds.filter((prev) => prev !== id),
          }));
        }

        if (get().productIds.length >= MAX_COMPARE_COUNT) return;

        return set((state) => ({
          productIds: [...state.productIds, id],
        }));
      },

      reset: () => {
        return set(() => ({
          productIds: [],
        }));
      },
    }),

    {
      name: "study-compare",
      partialize: (state) => ({
        productIds: state.productIds,
      }),
    },
  ),
);
