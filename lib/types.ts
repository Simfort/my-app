import { ERROR_STROKES } from "./utils";

export type SignUpActionState = {
  data: Pick<User, "username" | "email" | "password">;
  errorType?: keyof typeof ERROR_STROKES;
  success?: boolean;
};
export type LoginActionState = {
  data: Pick<User, "email" | "password">;
  errorType?: keyof typeof ERROR_STROKES;
  success?: boolean;
};
export type User = {
  id: string;
  username: string;
  email: string;
  online: boolean;
  password: string;
  image?: string;
  chats?: Chat[];
};
export type Chat = { id: string; messages: Message[]; users: User[] };
export type Message = {
  id: string;
  from: Pick<User, "email" | "username">;
  fromId: string;
  toId: string;
  chatId: string;
  message: string;
  createdAt: string;
};
export type NextPage = { users: User[]; nextPage: number };
export type MessageData = {
  id: string;
  toId: string;
  from?: Pick<User, "email" | "username">;
  fromId: string;
  message: string;
  chatId: string;
  image?: ArrayBuffer | string;
  createdAt: string | Date;
};
export type Themes = "light" | "dark" | "night" | "soft-purple";

export type ColorTheme = {
  theme: Themes;
  colors: string[];
};
export type PutUserState = {
  data: Pick<User, "username" | "email" | "image">;
  error?: string;
};
