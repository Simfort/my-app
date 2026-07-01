import { CATEGORIES_CHANNEL } from "./utils";
import { User } from "./types";

export interface UseProfile {
  profile: User | null;
  status: "loading" | "auth" | "notauth";
  load: () => void;
}
export interface UseCategoryChannel {
  category: keyof typeof CATEGORIES_CHANNEL;
  setCategory: (arg: number) => void;
}
