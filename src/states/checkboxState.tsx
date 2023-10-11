import { atom, selector } from 'recoil';

// Define a type for the checkbox values
export interface CheckboxValue {
    [key: string]: boolean;
  }

// Create a Recoil atom to hold the checkbox state
export const checkboxState = atom<CheckboxValue>({
    key: 'checkboxState',
    default: {},
  });

  export const selectedGenusState = selector<string[]>({
    key: 'selectedGenusState',
    get: ({ get }) => {
      const checkboxValues = get(checkboxState);
      return Object.keys(checkboxValues).filter((genus) => checkboxValues[genus]);
    },
  });
