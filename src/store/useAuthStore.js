import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: localStorage.getItem("accessToken") || null,

  login: (data) => {
    localStorage.setItem("accessToken", data.access_token);

    set({
      accessToken: data.access_token,
    });
  },

  logout: () => {
    localStorage.removeItem("accessToken");

    set({
      accessToken: null,
      user: null,
    });
  },

  setUser: (user) => set({ user }),
}));
