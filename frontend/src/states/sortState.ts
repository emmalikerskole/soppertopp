import { atom } from "recoil";

export const activeSortState = atom({
  key: "activeSortState",
  default: "",
});

export const selectedSortState = atom({
  key: "selectedSortState",
  default: "",
});
