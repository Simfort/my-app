import { create } from "zustand";
import { UseChat } from "../storesType";

export const useChat = create<UseChat>((set) => ({
  chat: null,
  setChat(chat) {
    set({ chat });
  },
}));
