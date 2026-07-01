import { create } from "zustand";
import { UseCategoryChannel } from "../storesType";

export const useCategoryChannel = create<UseCategoryChannel>((set) => ({
  category: 0,
  setCategory: (category) => {
    set({ category });
  },
}));
