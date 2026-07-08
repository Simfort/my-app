import { create } from "zustand";
import { Chat } from "../types";
import { UseChats } from "../storesType";

export const useChats = create<UseChats>((set) => ({
  chats: [],
  setChats(chats: Chat[]) {
    set({ chats });
  },
}));
