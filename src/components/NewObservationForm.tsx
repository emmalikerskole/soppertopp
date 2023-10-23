import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import {
  countyInputState,
  descriptionInputState,
  imageInputState,
  observationDateInputState,
  observationPositionState,
  observationsState,
  observerNameInputState,
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";
import { LocationSelectionMap } from "./LocationSelectionMap";
import { NewObservationInputFields } from "./NewObservationInputFields";
import { flame } from "../utils/colorPalette";
import { Dayjs } from "dayjs";

interface Props {
  fungusId: string;
  fungusName: string;
  displayVisible: boolean;
  setDisplayVisible: (a: boolean) => void;
}

/**
 * A React functional component managing a form for uploading new observations of fungi. Has input
 * fields for date, county, observer name, description, image (not required) and coordinate
 * selection. Also handles validation before submission and updates global states associated with
 * each input.
 *
 * @param fungusId The ID (string) of the fungus to add an observation of
 * @param fungusName The name (string) of the fungus to add an observation of
 * @param displayVisible A boolean denoting whether the form should be visible
 * @param setDisplayVisible A callback function setting the displayVisible boolean
 *
 * @returns A React functional component for uploading a new fungus observation
 */
export const NewObservationForm = ({
  fungusId,
  fungusName,
  displayVisible,
  setDisplayVisible,
}: Props) => {
  const setSelectedFungusIdForObservation = useSetRecoilState(
    selectedFungusIdForObservationState,
  );
  const [observerNameInput, setObserverNameInput] = useRecoilState(
    observerNameInputState,
  );
  const [countyInput, setCountyInput] = useRecoilState(countyInputState);
  const [descriptionInput, setDescriptionInput] = useRecoilState(
    descriptionInputState,
  );
  const [observationPosition, setObservationPosition] = useRecoilState(
    observationPositionState,
  );
  const [observationDateInput, setObservationDateInput] = useRecoilState(
    observationDateInputState,
  );
  const setSelectedFungusNameForObservation = useSetRecoilState(
    selectedFungusNameForObservationState,
  );
  const [observations, setObservations] = useRecoilState(observationsState);
  const [imageInput, setImageInput] = useRecoilState(imageInputState);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);

  /**
   * TEMPORARY FUNCTION
   *
   * Finds the next ID to assign to the observation when submitting it
   *
   * @returns A number as a string, defining the ID to assign the observation
   */
  const getNextObservationId = () => {
    if (observations.length === 0) {
      return "1";
    }
    const highestId = observations.reduce((maxId, observation) => {
      const observationId = parseInt(observation.observationId, 10) || 0;
      return observationId > maxId ? observationId : maxId;
    }, 0);
    return (highestId + 1).toString();
  };

  /**
   * TEMPORARY FUNCTION
   *
   * Add a new observation to the observation list state, based on the input fields
   */
  const handleSubmit = () => {
    if (observationPosition && observationDateInput) {
      const newObservations = [...observations];
      newObservations.push({
        observationId: getNextObservationId(),
        fungusId: fungusId,
        speciesName: fungusName,
        authorName: observerNameInput,
        description: descriptionInput,
        date: observationDateInput.format("DD.MM.YYYY"),
        county: countyInput,
        coordinates: {
          lat: observationPosition.lat.toString(),
          long: observationPosition.lng.toString(),
        },
      });
      setObservations(newObservations);
    }
    setDisplayVisible(false);
    clearInputFields();
  };

  /**
   * Enables the submit button if all necessary requirements are met
   */
  useEffect(() => {
    if (
      observerNameInput &&
      countyInput &&
      descriptionInput &&
      observationPosition &&
      observationDateInput &&
      isImageInputWithinSize() &&
      isDateTodayOrBefore()
    ) {
      setIsButtonDisabled(false);
    } else {
      setIsButtonDisabled(true);
    }
  }, [
    observerNameInput,
    countyInput,
    descriptionInput,
    observationPosition,
    observationDateInput,
    imageInput,
  ]);

  /**
   * Removes the image input when the form is reloaded, ensures no ambiguity of what file is
   * uploaded.
   */
  useEffect(() => {
    setImageInput(null);
  }, [displayVisible]);

  /**
   * Clears all input fields (global states) when opening the form for a new fungus species.
   */
  useEffect(() => {
    clearInputFields();
  }, [fungusId]);

  /**
   * Image upload validation. Checks whether either an image is not uploaded, or whether the image
   * size is under or equal to 1 MB.
   *
   * @returns A boolean
   */
  const isImageInputWithinSize = () => {
    return !imageInput || imageInput?.size <= 1048576;
  };

  const isDateTodayOrBefore = () => {
    if (!observationDateInput) {
      return false;
    }
    const today = new Date();
    return (
      observationDateInput.isSame(today, "day") ||
      observationDateInput.isBefore(today, "day")
    );
  };

  /**
   * Clears all input fields (global states)
   */
  const clearInputFields = () => {
    setSelectedFungusIdForObservation(fungusId);
    setSelectedFungusNameForObservation(fungusName);
    setObserverNameInput("");
    setCountyInput("");
    setDescriptionInput("");
    setObservationPosition(null);
    setObservationDateInput(null);
    setImageInput(null);
  };

  return (
    <Dialog
      open={displayVisible}
      onClose={() => setDisplayVisible(false)}
      fullWidth={true}
    >
      <DialogTitle color={flame} sx={{ mr: 4, mt: 2 }}>
        Last opp ny observasjon av {fungusName}
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={() => setDisplayVisible(false)}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
          color: (theme) => theme.palette.grey[500],
        }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <NewObservationInputFields />
        <DialogContentText variant="body2" sx={{ mt: 4, mb: 1 }}>
          Trykk for å velge stedet du gjorde observasjonen:
        </DialogContentText>
        <LocationSelectionMap />
      </DialogContent>
      <DialogContent>
        {isButtonDisabled ? (
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography color={flame} variant="body2" sx={{ mt: 1 }}>
              {!isImageInputWithinSize()
                ? "Bildet kan ikke være større enn 1 MB"
                : !isDateTodayOrBefore()
                ? "Vennligst velg en gyldig dato"
                : "Vennligst fyll inn alle felt og velg et sted"}
            </Typography>
            <Button disabled>Send inn</Button>
          </Box>
        ) : (
          <Button sx={{ float: "right" }} onClick={handleSubmit}>
            Send inn
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
};
