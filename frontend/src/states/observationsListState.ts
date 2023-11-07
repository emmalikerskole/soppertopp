import { atom } from "recoil";

export const observationsBatchSizeState = atom<number>({
  key: "observationsBatchSizeState",
  default: 2,
});

export const observationsOffsetState = atom<number>({
  key: "observationsOffsetState",
  default: 0,
});
