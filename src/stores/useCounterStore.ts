import { create } from "zustand";

interface counterStore {
  count: number;
  //   changeCount: number;
  increase: (item: number) => void;
  decrease: (item: number) => void;
  reset: () => void;
}

export const useCounterStore = create<counterStore>()((set, get) => ({
  count: 0,

  increase: (item: number) => {
    if (!Number.isInteger(item) || item <= 0) return;

    const currentCount = get().count;

    set({
      count: currentCount + item,
    });
  },

  decrease: (item: number) => {
    if (!Number.isInteger(item) || item <= 0) return;

    const currentCount = get().count;

    set({
      count: Math.max(0, currentCount - item),
    });
  },

  reset: () => {
    set({ count: 0 });
  },
}));
