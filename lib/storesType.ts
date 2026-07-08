import { CATEGORIES_CHANNEL } from "./utils";
import { Chat, MessageData, User } from "./types";

export interface UseProfile {
  profile: User | null;
  status: "loading" | "auth" | "notauth";
  load: () => void;
  setUser: (user: User | null) => void;
}
export interface UseCategoryChannel {
  category: keyof typeof CATEGORIES_CHANNEL;
  setCategory: (arg: keyof typeof CATEGORIES_CHANNEL) => void;
}

export interface UseNavFooter {
  selected: number;
  setSelected: (arg: number) => void;
}
export interface UseUsers {
  users: User[];
  currentPage: number;
  username: string;
  remaining: number;
  isPending: boolean;
  total: number;
  setPage: (page: number) => void;
  setUsers: (username: string, page?: number) => void;
  refetch: () => void;
}
export interface UseChat {
  chat: Chat | null;
  setChat: (chat: Chat | null) => void;
}
export interface UseMessages {
  messages: MessageData[];
  setMessages: (messages: MessageData[]) => void;
  addMessage: (message: MessageData) => void;
}

export interface UseNotification {
  notification: MessageData | null;
  setNotification: (notification: MessageData | null) => void;
}
export interface UseChats {
  chats: Chat[];
  setChats: (arg: Chat[]) => void;
}
