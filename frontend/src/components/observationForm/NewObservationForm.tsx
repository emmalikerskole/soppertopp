import {
    Box,
    Button,
    Dialog,
    DialogContent,
    DialogContentText,
    DialogTitle,
    IconButton,
    Tooltip,
    Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect } from "react";
import { useRecoilState, useRecoilValue } from "recoil";
import {
    descriptionInputState,
    imageInputState,
    locationInputErrorState,
    observationDateInputState,
    observationPositionState,
    observerNameInputState,
} from "../../states/observationInputState";
import { LocationSelectionMap } from "./LocationSelectionMap";
import { NewObservationInputFields } from "./NewObservationInputFields";
import { useMutation } from "@apollo/client";
import { ADD_OBSERVATION } from "../../api/observationQueries";
import { useClearObservationFormInputFields } from "../../hooks/useClearObservationFormInputFields";
import { useThemeContext } from "../../hooks/useThemeContext";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { useNewObservationInputValidation } from "../../hooks/useNewObservationInputValidation";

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
    const locationInputError = useRecoilValue(locationInputErrorState);
    const clearInputFields = useClearObservationFormInputFields(
        fungusId,
        fungusName
    );
    const [addObservation, { loading }] = useMutation(ADD_OBSERVATION);
    const { theme, mode } = useThemeContext();
    const { isScreenMinimumMedium } = useScreenBreakPoints();
    const checkForInputErrors = useNewObservationInputValidation();

    /**
     * Clears the form and reloads the page.
     */
    const finalizeSubmission = () => {
        setDisplayVisible(false);
        clearInputFields();
        setTimeout(() => {
            window.location.reload();
        }, 200);
    };

    /**
     * Sends the observation to the backend to be saved in the database
     */
    const handleSubmit = async () => {
        const errorHappened = checkForInputErrors();
        if (errorHappened || !observationPosition || !observationDateInput) {
            return;
        }

        try {
            // Uploads text data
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

            // Uploads image
            if (result.data.addObservation && imageInput) {
                const idOfObservation = result.data.addObservation.id;
                const newBlob = new Blob([imageInput], {
                    type: imageInput.type,
                });
                const formData = new FormData();
                formData.append(
                    "obsImg",
                    newBlob,
                    String(idOfObservation) + ".jpg"
                );

                const response = await fetch(
                    "http://it2810-62.idi.ntnu.no:4040/upload",
                    {
                        method: "POST",
                        body: formData,
                    }
                );

                if (!response.ok) {
                    alert("Det skjedde en feil ved bildeopplastingen");
                    return;
                }
            }

            finalizeSubmission();
        } catch (error) {
            alert(
                "Det skjedde en feil ved opplastingen: " +
                    (error as Error).message
            );
        }
    };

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

    return (
        <Dialog
            PaperProps={{
                style: {
                    //For some reason this color is not appearing as dark as it should
                    backgroundColor: theme.palette.background.paper,
                },
            }}
            open={displayVisible}
            onClose={() => setDisplayVisible(false)}
            fullWidth={true}
            sx={{
                "& .MuiPaper-root": {
                    background:
                        theme.palette.mode === "light"
                            ? theme.palette.background.paper
                            : theme.palette.background.default,
                },
            }}
        >
            <DialogTitle
                // Orange text in light mode and white in dark mode, as the background
                // is not appearing as dark as it should, making the contrast too poor
                color={mode === "light" ? "primary" : "primary.light"}
                variant="h2"
                sx={{ mr: 4, mt: 2, fontSize: isScreenMinimumMedium ? 25 : 20 }}
            >
                Last opp ny observasjon av {fungusName}
            </DialogTitle>
            <Tooltip arrow title="Lukk observasjonsskjema">
                <IconButton
                    aria-label="Lukk observasjonsskjema"
                    onClick={() => setDisplayVisible(false)}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </Tooltip>
            <DialogContent>
                <NewObservationInputFields />
                <DialogContentText
                    variant="body2"
                    color={!locationInputError ? "textPrimary" : "error"}
                    sx={{ mt: 4, mb: 1 }}
                >
                    {!locationInputError
                        ? "* Trykk på stedet du gjorde observasjonen, eller skriv inn koordinatene manuelt:"
                        : "* Vennligst velg et observasjonssted i Norge eller Svalbard:"}
                </DialogContentText>
                <LocationSelectionMap />
            </DialogContent>
            <DialogContent sx={{ overflow: "visible" }}>
                {loading ? (
                    <Typography>Laster opp...</Typography>
                ) : (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                        }}
                    >
                        {" "}
                        <Typography
                            variant="body2"
                            color={
                                mode === "light" ? "primary" : "primary.light"
                            }
                            sx={{ mt: 1 }}
                        >
                            Alle felt med * er obligatoriske
                        </Typography>
                        <Button sx={{ float: "right" }} onClick={handleSubmit}>
                            <Typography
                                variant="body2"
                                color={
                                    mode === "light"
                                        ? "primary"
                                        : "primary.light"
                                }
                            >
                                Send inn
                            </Typography>
                        </Button>
                    </Box>
                )}
            </DialogContent>
        </Dialog>
    );
};
