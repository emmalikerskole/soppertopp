import { LatLng, LatLngExpression } from "leaflet";
import { atom } from "recoil";
import { Dayjs } from "dayjs";

/**
 * Holds the ID of the fungus species to add an observation of
 */
export const selectedFungusIdForObservationState = atom<number>({
    key: "selectedFungusForObservationState",
    default: 0,
});

/**
 * Holds the name of the fungus species to add an observation of
 */
export const selectedFungusNameForObservationState = atom<string>({
    key: "selectedFungusNameForObservationState",
    default: "",
});

/**
 * Holds the date input value of the new observation form
 */
export const observationDateInputState = atom<Dayjs | null>({
    key: "observationDateInputState",
    default: null,
});

/**
 * Holds the observer name input value of the new observation form
 */
export const observerNameInputState = atom<string>({
    key: "observerNameInputState",
    default: "",
});

/**
 * Holds the description input value of the new observation form
 */
export const descriptionInputState = atom<string>({
    key: "descriptionInputState",
    default: "",
});

/**
 * Holds the image input value of the new observation form
 */
export const imageInputState = atom<File | null>({
    key: "imageInputState",
    default: null,
});

/**
 * Holds the observation position input value of the new observation form
 */
export const observationPositionState = atom<LatLng | null>({
    key: "observationPositionState",
    default: null,
});

/**
 * Holds a boolean denoting whether there is an active date input error
 */
export const dateInputErrorState = atom<boolean>({
    key: "dateInputErrorState",
    default: false,
});

/**
 * Holds a boolean denoting whether there is an active observer name input error
 */
export const nameInputErrorState = atom<boolean>({
    key: "nameInputErrorState",
    default: false,
});

/**
 * Holds a boolean denoting whether there is an active description input error
 */
export const descriptionInputErrorState = atom<boolean>({
    key: "descriptionInputErrorState",
    default: false,
});

/**
 * Holds a boolean denoting whether there is an active image input error
 */
export const imageInputErrorState = atom<boolean>({
    key: "imageInputErrorState",
    default: false,
});

/**
 * Holds a boolean denoting whether there is an active observation location input error
 */
export const locationInputErrorState = atom<boolean>({
    key: "locationInputErrorState",
    default: false,
});

/**
 * Holds the active map center position
 */
export const mapCenterState = atom<LatLngExpression>({
    key: "mapCenterState",
    default: [63.446827, 10.421906],
});
