import { atom, selector } from "recoil";

export interface CheckboxValue {
    [key: string]: boolean;
}

/**
 * Holds checkbox values of all fungi genera
 */
export const checkboxGenusState = atom<CheckboxValue>({
    key: "checkboxGenusState",
    default: {},
});

/**
 * Holds a list of the selected fungi genus to filter on
 */
export const selectedGenusState = selector<string[]>({
    key: "selectedGenusState",
    get: ({ get }) => {
        const checkboxValues = get(checkboxGenusState);
        return Object.keys(checkboxValues).filter(
            (selectedGenus) => checkboxValues[selectedGenus]
        );
    },
});

/**
 * Holds a list of the applied fungi genus to filter on
 */
export const activeGenusState = atom<string[]>({
    key: "activeGenusState",
    default: [],
});

/**
 * Holds checkbox values of all risk levels
 */
export const checkboxRiskLevelState = atom<CheckboxValue>({
    key: "checkboxRiskLevelState",
    default: {},
});

/**
 * Holds a list of the selected risk levels to filter on
 */
export const selectedRiskLevelState = selector<string[]>({
    key: "selectedRiskLevelState",
    get: ({ get }) => {
        const checkboxValues = get(checkboxRiskLevelState);
        return Object.keys(checkboxValues).filter(
            (selectedRiskLevel) => checkboxValues[selectedRiskLevel]
        );
    },
});

/**
 * Holds a list of the applied risk levels to filter on
 */
export const activeRiskLevelState = atom<string[]>({
    key: "activeRiskLevelState",
    default: [],
});
