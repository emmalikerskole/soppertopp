import { atom } from "recoil";

export const activeSearchState = atom({
  key: "activeSearchState",
  default: "",
});

export const selectedSearchState = atom({
  key: "selectedSearchState",
  default: "",
});

export const isSearchActivationAutoState = atom({
  key: "isSearchActivationAuto",
  default: true, 
});

export const selectedBatchSizeState = atom({
  key: "selectedBatchSizeState",
  default: 24,
});

export const activeBatchSizeState = atom({
  key: "activeBatchSizeState",
  default: 24,
});


export const isAdvancedSearchVisibleState = atom({
  key: "isAdvancedSearchVisibleState",
  default: true,
});