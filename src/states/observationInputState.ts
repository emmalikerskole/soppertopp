import { LatLng } from "leaflet";
import { atom } from "recoil";
import {
  UserObservation,
  userObservations,
} from "../utils/userObservationsData";
import { Dayjs } from "dayjs";

export const selectedFungusIdForObservationState = atom<string>({
  key: "selectedFungusForObservationState",
  default: "",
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

export const countyInputState = atom<string>({
  key: "countyInputState",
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

/**
 * TEMPORARY STATE FOR OBSERVATIONS
 */
export const observationsState = atom<UserObservation[]>({
  key: "observationsState",
  default: userObservations,
});
