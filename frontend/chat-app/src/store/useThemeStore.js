import { create } from "zustand";

export const useThemeStore = create((set) => ({//theme state
  theme: localStorage.getItem("chat-theme") || "coffee",//setting the theme state and updating local storage
  setTheme: (theme) => {
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));