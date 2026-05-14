import { create } from "zustand";

export type SnackbarType = "success" | "error" | "info" | "warning";

interface UIState {
  isVisible: boolean;
  message: string;
  type: SnackbarType;
  // Actions
  showMsg: (message: string, type?: SnackbarType) => void;
  hideMsg: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  isVisible: false,
  message: "",
  type: "info",

  showMsg: (message, type = "success") => {
    set({ isVisible: true, message, type });
    // ၃ စက္ကန့်ပြည့်ရင် အလိုအလျောက် ပြန်ပိတ်မယ်
    setTimeout(() => {
      set({ isVisible: false });
    }, 3000);
  },

  hideMsg: () => set({ isVisible: false }),
}));