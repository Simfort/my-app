import { create } from "zustand";
import { UseNavFooter } from "./../storesType";

export const useNavFooter = create<UseNavFooter>((set) => ({
  selected: 0,
  setSelected(arg) {
    set({ selected: arg });
  },
}));
