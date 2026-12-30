import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CompareStore {
  prductIds: number[];
  addRemoveProductIds: (id: number) => void;
  reset: () => void;
}

export const useCompareStore = create<CompareStore>()(
  persist(
    (set, get) => ({
      prductIds: [],

      addRemoveProductIds: (id: number) => {
        if (get().prductIds.includes(id)) {
          return set(() => ({
            prductIds: get().prductIds.filter((prev) => prev !== id),
          }));
        }

        return set((state) => ({
          prductIds: [...state.prductIds, id],
        }));
      },

      reset: () => {
        return set(() => ({
          prductIds: [],
        }));
      },
    }),

    {
      name: "study-compare",
      partialize: (state) => ({
        prductIds: state.prductIds,
      }),
    },
  ),
);
