"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AppState {
  theme: "dark" | "light";
  toggleTheme: () => void;
  isMusicPlaying: boolean;
  toggleMusic: () => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  commandPaletteOpen: boolean;
  toggleCommandPalette: () => void;
  cursorVariant: string;
  setCursorVariant: (variant: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: "dark",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
      isMusicPlaying: false,
      toggleMusic: () =>
        set((state) => ({ isMusicPlaying: !state.isMusicPlaying })),
      isLoading: true,
      setIsLoading: (loading) => set({ isLoading: loading }),
      activeSection: "home",
      setActiveSection: (section) => set({ activeSection: section }),
      commandPaletteOpen: false,
      toggleCommandPalette: () =>
        set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),
      cursorVariant: "default",
      setCursorVariant: (variant) => set({ cursorVariant: variant }),
    }),
    {
      name: "portfolio-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme }),
    }
  )
);
