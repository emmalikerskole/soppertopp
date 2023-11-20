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
import { useRecoilState, useRecoilValue } from "recoil";
import {
  descriptionInputState,
  imageInputState,
  observationDateInputState,
  observationPositionState,
  observerNameInputState,
} from "../states/observationInputState";
import { LocationSelectionMap } from "./LocationSelectionMap";
import { NewObservationInputFields } from "./NewObservationInputFields";
import { useMutation } from "@apollo/client";
import { ADD_OBSERVATION } from "../api/observationQueries";
import { useClearObservationFormInputFields } from "../hooks/useClearObservationFormInputFields";
import { Dayjs } from "dayjs";
import { LatLng } from "leaflet";
import pointInPolygon from "point-in-polygon";
import { norwayBounds } from "../utils/norwayBounds";
import { useThemeContext } from "../hooks/useThemeContext";


interface Props {
  fungusId: number;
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
  const observerNameInput = useRecoilValue(observerNameInputState);
  const descriptionInput = useRecoilValue(descriptionInputState);
  const observationPosition = useRecoilValue(observationPositionState);
  const observationDateInput = useRecoilValue(observationDateInputState);
  const [imageInput, setImageInput] = useRecoilState(imageInputState);
  const [isButtonDisabled, setIsButtonDisabled] = useState(true);
  const clearInputFields = useClearObservationFormInputFields(
    fungusId,
    fungusName,
  );
  const [addObservation, { loading }] = useMutation(ADD_OBSERVATION);

  /**
   * Sends the observation to the backend to be saved in the database
   */
  const handleSubmit = async () => {
    if (observationPosition && observationDateInput) {
      try {
        const result = await addObservation({
          variables: {
            fungusId: fungusId,
            observerName: observerNameInput,
            description: descriptionInput,
            date: observationDateInput.format("YYYY.MM.DD"),
            lat: observationPosition.lat,
            long: observationPosition.lng,
          },
        });

        if (result.data) {
          setDisplayVisible(false);
          clearInputFields();
          setTimeout(() => {
            window.location.reload();
          }, 200);
        }
      } catch (error) {
        alert(
          "Det skjedde en feil ved opplastingen: " + (error as Error).message,
        );
      }
    }
  };

  /**
   * Image upload validation. Checks whether either an image is not uploaded, or whether the image
   * size is under or equal to 1 MB.
   *
   * @param image A file to validate
   * @returns A boolean
   */
  const isImageInputWithinSize = (image: File | null) => {
    return !image || image?.size <= 1048576;
  };

  /**
   * Date input validation. Checks whether the input date is either today or the day before today.
   *
   * @param date A Dayjs object to validate
   * @returns A boolean
   */
  const isDateTodayOrBefore = (date: Dayjs | null) => {
    if (!date) {
      return false;
    }
    const today = new Date();
    return date.isSame(today, "day") || date.isBefore(today, "day");
  };

  /**
   * String input validation. Checks whether a string is not merely whitespace.
   *
   * @param inputString A string to validate
   * @returns A boolean
   */
  const isStringInputValid = (inputString: string) => {
    return inputString.trim() !== "";
  };

  const isMarkerInsideNorway = (markerPosition: LatLng) => {
    const point = [markerPosition.lng, markerPosition.lat];
    return (
      pointInPolygon(point, norwayBounds.features[0].geometry.coordinates[0]) ||
      pointInPolygon(point, norwayBounds.features[1].geometry.coordinates[0])
    );
  };

  /**
   * Enables the submit button if all necessary requirements are met
   */
  useEffect(() => {
    if (
      isStringInputValid(observerNameInput) &&
      isStringInputValid(descriptionInput) &&
      observationPosition &&
      observationDateInput &&
      isImageInputWithinSize(imageInput) &&
      isDateTodayOrBefore(observationDateInput) &&
      isMarkerInsideNorway(observationPosition)
    ) {
      setIsButtonDisabled(false);
    } else {
      setIsButtonDisabled(true);
    }
  }, [
    observerNameInput,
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
  }, [displayVisible, setImageInput]);

  /**
   * Clears all input fields (global states) when opening the form for a new fungus species.
   */
  useEffect(() => {
    clearInputFields();
  }, [clearInputFields, fungusId]);

  const { theme } = useThemeContext();

  return (
    <Dialog
      PaperProps={{
        style: {
          //For some reason this color is not appearing as dark as it should
          backgroundColor: theme.palette.background.paper
        }
      }}
      open={displayVisible}
      onClose={() => setDisplayVisible(false)}
      fullWidth={true}
    >
      <DialogTitle 
        // Orange text in light mode and white in dark mode, as the background
        // is not appearing as dark as it should, making the contrast too poor
        color={theme.palette.mode === "light" ? "primary" : "text.primary"}
        fontSize="24px" 
        sx={{ mr: 4, mt: 2 }}
        >
        Last opp ny observasjon av {fungusName}
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={() => setDisplayVisible(false)}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
        }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <NewObservationInputFields />
        <DialogContentText
          variant="body2"
          color="textPrimary"
          sx={{ mt: 4, mb: 1 }}
        >
          Trykk for å velge stedet du gjorde observasjonen:
        </DialogContentText>
        <LocationSelectionMap />
      </DialogContent>
      <DialogContent sx={{ overflow: "visible" }}>
        {isButtonDisabled ? (
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography color="textPrimary" variant="body2" sx={{ mt: 1 }}>
              {!isImageInputWithinSize(imageInput)
                ? "Bildet kan ikke være større enn 1 MB"
                : !isDateTodayOrBefore(observationDateInput)
                ? "Vennligst velg en gyldig dato"
                : observationPosition &&
                  !isMarkerInsideNorway(observationPosition)
                ? "Vennligst velg et sted i Norge eller Svalbard"
                : "Vennligst fyll inn alle felt og velg et sted"}
            </Typography>
            <Button disabled >Send inn</Button>
          </Box>
        ) : loading ? (
          <Typography>Laster opp...</Typography>
        ) : (
          <Button 
            sx={{ 
              float: "right" ,
              color: theme.palette.mode === "light" ? "primary" : "text.primary"
            }} 
            onClick={handleSubmit}
          >
            Send inn
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
};
