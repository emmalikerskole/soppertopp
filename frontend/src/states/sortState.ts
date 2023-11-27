import { atom } from "recoil";

/**
 * Holds the applied sort mode for search results
 */
export const activeSortState = atom({
    key: "activeSortState",
    default: "",
});

/**
 * Holds the selected sort mode for search results
 */
export const selectedSortState = atom({
    key: "selectedSortState",
    default: "",
});
