import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "light" | "dark";

interface Settings {
  theme: Theme;
  fontSize: number;
}

interface SettingsStore {
  settings: Settings;
  setTheme: (theme: Theme) => void;
  setFontSize: (fontSize: number) => void;
  reset: () => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set, get) => ({
      settings: {
        theme: "light",
        fontSize: 16,
      },

      setTheme: (theme) => {
        set((state) => ({
          settings: {
            ...state.settings,
            theme: theme,
          },
        }));
      },

      setFontSize: (fontSize) => {
        set((state) => ({
          settings: {
            ...state.settings,
            fontSize: get().settings.fontSize + fontSize,
          },
        }));
      },

      reset: () => {
        set(() => ({
          settings: {
            theme: "light",
            fontSize: 16,
          },
        }));
      },
    }),
    {
      name: "study-settings",
    },
  ),
);
