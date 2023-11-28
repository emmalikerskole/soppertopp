import { atom } from "recoil";

/**
 * A function for getting a value saved in local storage, if it exists
 *
 * @param key the key of the possibly stored item
 * @param fallback a value to return if the stored item is not found
 * @returns
 */
const getLocalStorageValue = (key: string, fallback: unknown) => {
    const storedValue = localStorage.getItem(key);
    return storedValue !== null ? JSON.parse(storedValue) : fallback;
};

/**
 * Holds the applied search term
 */
export const activeSearchState = atom({
    key: "activeSearchState",
    default: "",
});

/**
 * Holds the inputed search term
 */
export const selectedSearchState = atom({
    key: "selectedSearchState",
    default: "",
});

/**
 * Holds a boolean denoting whther automatic search is activated
 */
export const isSearchActivationAutoState = atom({
    key: "isSearchActivationAuto",
    default: getLocalStorageValue("isSearchActivationAuto", true),
});

/**
 * Holds a number denoting the selected bach size when loading more fungi species
 */
export const selectedBatchSizeState = atom({
    key: "selectedBatchSizeState",
    default: getLocalStorageValue("selectedBatchSize", 24),
});

/**
 * Holds a number denoting the applied bach size when loading more fungi species
 */
export const activeBatchSizeState = atom({
    key: "activeBatchSizeState",
    default: getLocalStorageValue("selectedBatchSize", 24),
});

/**
 * Holds a boolean denoting whether the advanced search options are visible
 */
export const isAdvancedSearchVisibleState = atom({
    key: "isAdvancedSearchVisibleState",
    default: true,
});
