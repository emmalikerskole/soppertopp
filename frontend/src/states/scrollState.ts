import { atom } from "recoil";

export const scrollState = atom<number>({
  key: "scrollState",
  default: 0,
});
