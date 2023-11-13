import { atom } from "recoil";

export const activeSearchState = atom({
  key: "activeSearchState",
  default: "",
});

export const selectedSearchState = atom({
  key: "selectedSearchState",
  default: "",
});

export const isContinuousSearchActiveState = atom({
  key: "isContinuousSearchActive",
  default: true, 
});