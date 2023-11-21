import { atom } from "recoil";

const getLocalStorageValue = (key: string, fallback: unknown) => {
  const storedValue = localStorage.getItem(key);
  return storedValue !== null ? JSON.parse(storedValue) : fallback;
};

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
  default: getLocalStorageValue("isSearchActivationAuto", true),
});

export const selectedBatchSizeState = atom({
  key: "selectedBatchSizeState",
  default: getLocalStorageValue("selectedBatchSize", 24),
});

export const activeBatchSizeState = atom({
  key: "activeBatchSizeState",
  default: getLocalStorageValue("selectedBatchSize", 24)
});

export const isAdvancedSearchVisibleState = atom({
  key: "isAdvancedSearchVisibleState",
  default: true,
});
