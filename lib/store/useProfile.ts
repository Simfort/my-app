import { create } from "zustand";
import { auth } from "../actions/auth";
import { UseProfile } from "../storesType";

export const useProfile = create<UseProfile>((set) => ({
  profile: null,
  status: "loading",
  load: async () => {
    set({ status: "loading" });
    const user = await auth();
    if (user.error) {
      set({ status: "notauth" });
      set({ profile: null });
    } else {
      set({ status: "auth" });
      set({ profile: user.data });
    }
  },
}));
