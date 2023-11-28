import { Box, IconButton, TextField, Typography } from "@mui/material";
import { useRecoilState } from "recoil";
import {
    observerNameInputState,
    descriptionInputState,
    observationDateInputState,
    imageInputState,
    dateInputErrorState,
    nameInputErrorState,
    descriptionInputErrorState,
    imageInputErrorState,
} from "../../states/observationInputState";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Dayjs } from "dayjs";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import ClearIcon from "@mui/icons-material/Clear";

const shouldDisableDate = (date: Dayjs) => {
    const today = new Date();
    return date.isAfter(today, "day");
};

/**
 * A React functional component for the input fields for adding a new observation. Contains fileds
 * for date, conty, obsever name, description and image (not required).
 *
 * @returns A React functional component for input fields for an observation
 */
export const NewObservationInputFields = () => {
    const [observationDateInput, setObservationDateInput] = useRecoilState(
        observationDateInputState
    );
    const [observerNameInput, setObserverNameInput] = useRecoilState(
        observerNameInputState
    );
    const [descriptionInput, setDescriptionInput] = useRecoilState(
        descriptionInputState
    );
    const [imageFile, setImageFile] = useRecoilState(imageInputState);
    const [dateInputError, setDateInputError] =
        useRecoilState(dateInputErrorState);
    const [nameInputError, setNameInputError] =
        useRecoilState(nameInputErrorState);
    const [descriptionInputError, setDescriptionInputError] = useRecoilState(
        descriptionInputErrorState
    );
    const [imageInputError, setImageInputError] =
        useRecoilState(imageInputErrorState);
    const { isScreenMinimumSmall } = useScreenBreakPoints();

    /**
     * Sets the image input file to null and removes it from the input element
     */
    const handleRemoveImage = () => {
        setImageFile(null);
        const fileInput = document.getElementById(
            "imageInputElement"
        ) as HTMLInputElement;
        if (fileInput) {
            fileInput.value = "";
            setImageInputError(false);
        }
    };

    /** Updates the image input state when a new image is uploaded */
    const handleImageFileChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            setImageFile(selectedFile);
            setImageInputError(false);
        }
    };

    /** Updates the observer name input state on input change */
    const handleObserverNameInputChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setObserverNameInput(event.target.value);
        setNameInputError(false);
    };

    /** Updates the description input state on input change */
    const handleDescriptionInputChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setDescriptionInput(event.target.value);
        setDescriptionInputError(false);
    };

    return (
        <Box>
            <Typography variant="body2" color="textPrimary" sx={{ mb: 2 }}>
                * Velg dato observasjonen ble gjort:
            </Typography>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                    label="Dato"
                    autoFocus
                    value={observationDateInput}
                    onChange={(newValue) => {
                        setObservationDateInput(newValue);
                        setDateInputError(false);
                    }}
                    shouldDisableDate={shouldDisableDate}
                    format="DD/MM/YYYY"
                />
            </LocalizationProvider>
            {dateInputError && (
                <Typography color="error" variant="body2" sx={{ mb: 1 }}>
                    Vennligst velg en gyldig dato
                </Typography>
            )}
            <TextField
                error={nameInputError}
                helperText={
                    nameInputError ? "Vennligst fyll inn ditt navn" : ""
                }
                margin="dense"
                id="navn"
                label="* Ditt navn"
                type="text"
                fullWidth
                variant="standard"
                value={observerNameInput}
                onChange={handleObserverNameInputChange}
            />
            <TextField
                multiline //Bug: causes "Missing form label" from Wave
                error={descriptionInputError}
                helperText={
                    descriptionInputError
                        ? "Vennligst fyll inn en beskrivelse"
                        : ""
                }
                margin="dense"
                id="beskrivelse"
                label="* Beskrivelse"
                type="text"
                fullWidth
                variant="standard"
                value={descriptionInput}
                onChange={handleDescriptionInputChange}
            />
            <Box sx={{ mt: 3 }}>
                <Typography color="textPrimary" variant="body2" sx={{ mb: 1 }}>
                    Last opp et .jpg bilde (valgfritt)
                </Typography>
                <Box
                    sx={
                        isScreenMinimumSmall
                            ? {
                                  display: "flex",
                                  justifyContent: "space-between",
                              }
                            : {}
                    }
                >
                    <Box sx={{ mt: 1 }}>
                        <input
                            id="imageInputElement"
                            type="file"
                            accept=".jpg"
                            onChange={handleImageFileChange}
                            aria-label="Last opp bilde"
                        />
                        {imageInputError && (
                            <Typography
                                color="error"
                                variant="body2"
                                sx={{ mb: 1 }}
                            >
                                Bildet kan ikke være større enn 1 MB
                            </Typography>
                        )}
                    </Box>
                    {imageFile && (
                        <IconButton onClick={handleRemoveImage}>
                            <ClearIcon />
                        </IconButton>
                    )}
                </Box>
            </Box>
        </Box>
    );
};
