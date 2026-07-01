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
  username: string;
  email: string;
  password: string;
  image?: string;
};
