import { atom } from "recoil";

export const selectedFungusNameState = atom<string>({
  key: "selectedFungusNameState",
  default: "",
});

export const selectedFungusIdState = atom<string>({
  key: "selectedFungusIdState",
  default: "",
});
