import { atom } from "recoil";

/**
 * Holds a number denoting the Y-axis scroll position
 */
export const scrollState = atom<number>({
    key: "scrollState",
    default: 0,
});
