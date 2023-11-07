import { useCallback } from "react";
import { useSetRecoilState } from "recoil";
import {
  descriptionInputState,
  imageInputState,
  observationDateInputState,
  observationPositionState,
  observerNameInputState,
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";

export const useClearObservationFormInputFields = (
  fungusId: number,
  fungusName: string,
) => {
  const setSelectedFungusIdForObservation = useSetRecoilState(
    selectedFungusIdForObservationState,
  );
  const setObserverNameInput = useSetRecoilState(observerNameInputState);
  const setDescriptionInput = useSetRecoilState(descriptionInputState);
  const setObservationPosition = useSetRecoilState(observationPositionState);
  const setObservationDateInput = useSetRecoilState(observationDateInputState);
  const setSelectedFungusNameForObservation = useSetRecoilState(
    selectedFungusNameForObservationState,
  );
  const setImageInput = useSetRecoilState(imageInputState);

  return useCallback(() => {
    setSelectedFungusIdForObservation(fungusId);
    setSelectedFungusNameForObservation(fungusName);
    setObserverNameInput("");
    setDescriptionInput("");
    setObservationPosition(null);
    setObservationDateInput(null);
    setImageInput(null);
  }, [
    fungusId,
    fungusName,
    setDescriptionInput,
    setImageInput,
    setObservationDateInput,
    setObservationPosition,
    setObserverNameInput,
    setSelectedFungusIdForObservation,
    setSelectedFungusNameForObservation,
  ]);
};
