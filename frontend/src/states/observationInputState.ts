import { LatLng, LatLngExpression } from "leaflet";
import { atom } from "recoil";
import { Dayjs } from "dayjs";

export const selectedFungusIdForObservationState = atom<number>({
  key: "selectedFungusForObservationState",
  default: 0,
});

export const selectedFungusNameForObservationState = atom<string>({
  key: "selectedFungusNameForObservationState",
  default: "",
});

export const observationDateInputState = atom<Dayjs | null>({
  key: "observationDateInputState",
  default: null,
});

export const observerNameInputState = atom<string>({
  key: "observerNameInputState",
  default: "",
});

export const descriptionInputState = atom<string>({
  key: "descriptionInputState",
  default: "",
});

export const imageInputState = atom<File | null>({
  key: "imageInputState",
  default: null,
});

export const observationPositionState = atom<LatLng | null>({
  key: "observationPositionState",
  default: null,
});

export const dateInputErrorState = atom<boolean>({
  key: "dateInputErrorState",
  default: false,
});

export const nameInputErrorState = atom<boolean>({
  key: "nameInputErrorState",
  default: false,
});

export const descriptionInputErrorState = atom<boolean>({
  key: "descriptionInputErrorState",
  default: false,
});

export const imageInputErrorState = atom<boolean>({
  key: "imageInputErrorState",
  default: false,
});

export const locationInputErrorState = atom<boolean>({
  key: "locationInputErrorState",
  default: false,
});

export const mapCenterState = atom<LatLngExpression>({
  key: "mapCenterState",
  default: [63.446827, 10.421906],
});
