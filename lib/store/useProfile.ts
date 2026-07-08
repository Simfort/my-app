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
      console.log(user);
      set({ status: "notauth" });
      set({ profile: null });
    } else {
      set({ status: "auth" });
      set({ profile: user.data });
    }
  },
  async setUser(user) {
    if (user) {
      set({ profile: user, status: "auth" });
    } else {
      set({ profile: user, status: "notauth" });
    }
  },
}));
