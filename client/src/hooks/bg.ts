import { create } from "zustand";

type State = {
  color: "green" | "blue";
  setColor(color: "green" | "blue"): void;
};

export const useGlobalColor = create<State>()((set) => ({
  color: "green",
  setColor: (color) => set({ color }),
}));
