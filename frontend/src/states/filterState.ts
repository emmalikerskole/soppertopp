import { atom, selector } from "recoil";

// Define a type for the checkbox values
export interface CheckboxValue {
  [key: string]: boolean;
}

// Create a Recoil atom to hold the genus checkbox state
export const checkboxGenusState = atom<CheckboxValue>({
  key: "checkboxGenusState",
  default: {},
});

export const selectedGenusState = selector<string[]>({
  key: "selectedGenusState",
  get: ({ get }) => {
    const checkboxValues = get(checkboxGenusState);
    return Object.keys(checkboxValues).filter(
      (selectedGenus) => checkboxValues[selectedGenus],
    );
  },
});

export const activeGenusState = atom<string[]>({
  key: "activeGenusState",
  default: [],
});

// Create a Recoil atom to hold the risk level checkbox state
export const checkboxRiskLevelState = atom<CheckboxValue>({
  key: "checkboxRiskLevelState",
  default: {},
});

export const selectedRiskLevelState = selector<string[]>({
  key: "selectedRiskLevelState",
  get: ({ get }) => {
    const checkboxValues = get(checkboxRiskLevelState);
    return Object.keys(checkboxValues).filter(
      (selectedRiskLevel) => checkboxValues[selectedRiskLevel],
    );
  },
});

export const activeRiskLevelState = atom<string[]>({
  key: "activeRiskLevelState",
  default: [],
});
