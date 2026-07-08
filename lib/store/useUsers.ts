import { create } from "zustand";
import type { UseUsers } from "../storesType";
import { check_NEXT_PUBLIC_API_URL } from "../utils";

export const useUsers = create<UseUsers>((set, get) => ({
  isPending: false,
  users: [],
  currentPage: 0,
  remaining: 0,
  total: 0,
  username: "",

  setUsers: async (username?: string, page?: number) => {
    set({ isPending: true });
    set({ username });
    try {
      const currentPage = page ?? get().currentPage;

      if (currentPage < 0) return; // защита

      const res = await fetch(
        `${check_NEXT_PUBLIC_API_URL()}/users/find?username=${username}&page=${currentPage}`,
        { credentials: "include" },
      );

      if (!res.ok) {
        throw new Error(res.statusText);
      }

      const data = await res.json();

      if (currentPage === 0) {
        set({ users: data.data, remaining: data.remaining, total: data.total });
      } else {
        set((state) => ({
          users: [...state.users, ...data.data],
          remaining: data.remaining,
          total: data.total,
        }));
      }
    } catch (error) {
      console.error(error);
      // Не очищаем users при ошибке: старые данные остаются
    } finally {
      set({ isPending: false });
    }
  },

  refetch: () => {
    const { username, currentPage } = get();
    get().setUsers(username, currentPage);
  },

  setPage: (num: number) => {
    if (num < 0) num = 0;
    set({ currentPage: num });
    get().refetch();
  },

  reset: () => {
    set({ users: [], currentPage: 0, remaining: 0, total: 0 });
  },
}));
