import { useRecoilValue, useSetRecoilState } from "recoil";
import {
    imageInputState,
    dateInputErrorState,
    nameInputErrorState,
    descriptionInputErrorState,
    imageInputErrorState,
    locationInputErrorState,
    descriptionInputState,
    observationDateInputState,
    observationPositionState,
    observerNameInputState,
} from "../states/observationInputState";
import {
    isDateTodayOrBefore,
    isStringInputValid,
    isImageInputWithinSize,
    isPositionInsideNorway,
} from "../utils/inputValidationMethods";

/**
 * A custom hook for returning a callback function that validates all the input fields of the
 * observation upload form and sets error states accordingly.
 *
 * @returns () => boolean - A callback function that returns a boolean indicating whether an error
 * happened or not
 */
export const useNewObservationInputValidation = () => {
    const observerNameInput = useRecoilValue(observerNameInputState);
    const descriptionInput = useRecoilValue(descriptionInputState);
    const observationPosition = useRecoilValue(observationPositionState);
    const observationDateInput = useRecoilValue(observationDateInputState);
    const imageInput = useRecoilValue(imageInputState);
    const setDateInputError = useSetRecoilState(dateInputErrorState);
    const setNameInputError = useSetRecoilState(nameInputErrorState);
    const setDescriptionInputError = useSetRecoilState(
        descriptionInputErrorState
    );
    const setImageInputError = useSetRecoilState(imageInputErrorState);
    const setLocationInputError = useSetRecoilState(locationInputErrorState);

    return () => {
        let errorHappened = false;
        if (!isDateTodayOrBefore(observationDateInput)) {
            errorHappened = true;
            setDateInputError(true);
        } else {
            setDateInputError(false);
        }
        if (!isStringInputValid(observerNameInput)) {
            errorHappened = true;
            setNameInputError(true);
        } else {
            setNameInputError(false);
        }
        if (!isStringInputValid(descriptionInput)) {
            errorHappened = true;
            setDescriptionInputError(true);
        } else {
            setDescriptionInputError(false);
        }
        if (!isImageInputWithinSize(imageInput)) {
            errorHappened = true;
            setImageInputError(true);
        } else {
            setImageInputError(false);
        }
        if (
            !observationPosition ||
            !isPositionInsideNorway(observationPosition)
        ) {
            errorHappened = true;
            setLocationInputError(true);
        } else {
            setLocationInputError(false);
        }
        return errorHappened;
    };
};
