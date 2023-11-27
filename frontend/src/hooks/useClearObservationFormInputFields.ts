import { useCallback } from "react";
import { useSetRecoilState } from "recoil";
import {
    dateInputErrorState,
    descriptionInputErrorState,
    descriptionInputState,
    imageInputErrorState,
    imageInputState,
    locationInputErrorState,
    nameInputErrorState,
    observationDateInputState,
    observationPositionState,
    observerNameInputState,
    selectedFungusIdForObservationState,
    selectedFungusNameForObservationState,
} from "../states/observationInputState";

/**
 * A custom hook for clearing the input field states of the new observation form
 *
 * @param fungusId number
 * @param fungusName string
 * @returns
 */
export const useClearObservationFormInputFields = (
    fungusId: number,
    fungusName: string
) => {
    const setSelectedFungusIdForObservation = useSetRecoilState(
        selectedFungusIdForObservationState
    );
    const setObserverNameInput = useSetRecoilState(observerNameInputState);
    const setDescriptionInput = useSetRecoilState(descriptionInputState);
    const setObservationPosition = useSetRecoilState(observationPositionState);
    const setObservationDateInput = useSetRecoilState(
        observationDateInputState
    );
    const setSelectedFungusNameForObservation = useSetRecoilState(
        selectedFungusNameForObservationState
    );
    const setImageInput = useSetRecoilState(imageInputState);
    const setDateInputError = useSetRecoilState(dateInputErrorState);
    const setNameInputError = useSetRecoilState(nameInputErrorState);
    const setDescriptionInputError = useSetRecoilState(
        descriptionInputErrorState
    );
    const setImageInputError = useSetRecoilState(imageInputErrorState);
    const setLocationInputError = useSetRecoilState(locationInputErrorState);

    return useCallback(() => {
        setSelectedFungusIdForObservation(fungusId);
        setSelectedFungusNameForObservation(fungusName);
        setObserverNameInput("");
        setDescriptionInput("");
        setObservationPosition(null);
        setObservationDateInput(null);
        setImageInput(null);
        setDateInputError(false);
        setNameInputError(false);
        setDescriptionInputError(false);
        setImageInputError(false);
        setLocationInputError(false);
    }, [
        fungusId,
        fungusName,
        setDateInputError,
        setDescriptionInput,
        setDescriptionInputError,
        setImageInput,
        setImageInputError,
        setLocationInputError,
        setNameInputError,
        setObservationDateInput,
        setObservationPosition,
        setObserverNameInput,
        setSelectedFungusIdForObservation,
        setSelectedFungusNameForObservation,
    ]);
};
