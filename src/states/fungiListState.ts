// recoilState.ts
import { atom } from "recoil";
import { FungiSpecies } from "../utils/fungiData";
import { fungiData } from "../utils/fungiData";

export const fungiListState = atom<FungiSpecies[]>({
  key: "fungiListState",
  default: fungiData,
});

export const visibleCardsState = atom<number>({
  key: "visibleCardsState",
  default: 24,
});
