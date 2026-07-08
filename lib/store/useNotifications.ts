import { create } from "zustand";
import { UseNotification } from "../storesType";

export const useNotifications = create<UseNotification>((set) => ({
  notification: null,
  setNotification(notification) {
    set({ notification });
  },
}));
