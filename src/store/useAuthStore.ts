import { create } from "zustand";
import { authService } from "../services/api";
import type { User } from "../types/pos";

interface AuthState {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  checkAuth: () => Promise<void>;
  logOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  setUser: (user) => set({ user }),

  checkAuth: async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      set({ loading: false });
      return;
    }

    try {
      const res = await authService.getCurrentUser();
      set({ user: res.user || res });
    } catch (err) {
      localStorage.removeItem("token");
      set({ user: null });
    } finally {
      set({ loading: false });
    }
  },

  logOut: async () => {
    try {
      // ၁။ Backend ကို အကြောင်းကြားမယ် (Optional but recommended)
      // await authService.logout();
      // ၂။ Local Storage ထဲက Data တွေကို ရှင်းမယ်
      localStorage.removeItem("token");
      localStorage.removeItem("user-storage"); // အကယ်၍ persist သုံးထားရင်

      // ၃။ Zustand State ကို Reset လုပ်မယ်
      set({ user: null });

      // ၄။ Redirect ကတော့ Component ထဲကနေ navigate နဲ့ လုပ်တာ ပိုကောင်းပါတယ်
    } catch (error) {
      console.error("Logout error", error);
    }
  },
}));
