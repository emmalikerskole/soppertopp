import { atom } from "recoil";

export const selectedFungusNameState = atom<string>({
  key: "selectedFungusNameState",
  default: "",
});
