import { create } from "zustand";
import { UseMessages } from "../storesType";

export const useMessages = create<UseMessages>((set, get) => ({
  messages: [],
  setMessages(messages) {
    set({ messages });
  },
  addMessage(message) {
    set({ messages: [...get().messages, message] });
  },
}));
