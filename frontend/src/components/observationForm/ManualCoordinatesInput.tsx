import { TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import {
    mapCenterState,
    observationPositionState,
} from "../../states/observationInputState";
import { LatLng } from "leaflet";
import { useSetRecoilState } from "recoil";
import { useThemeContext } from "../../hooks/useThemeContext";

/**
 * A React functional component for manual supporting manual inputs of cooridinates for a map
 * marker
 *
 * @returns A React functional component
 */
export const ManualCoordinatesInput = () => {
    const [manualCoordinates, setManualCoordinates] = useState("");
    const [manualCoordinatesError, setManualCoordinatesError] = useState(false);
    const setObservationPosition = useSetRecoilState(observationPositionState);
    const setMapCenter = useSetRecoilState(mapCenterState);
    const { mode } = useThemeContext();

    /**
     * Updates the state holding the manual coordination inputs.
     */
    const handleManualCoordinatesChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setManualCoordinates(event.target.value);
        setManualCoordinatesError(false);
    };

    /**
     * Function for setting the location input state to the manual coordinates input, if the input
     * is valid.
     */
    const handleConfirmManualCoordinates = () => {
        const coordinatesPattern =
            /^-?(\d{1,2}(?:\.\d{1,})?|90(?:\.0{1,})?)\/-?(\d{1,3}(?:\.\d{1,})?|180(?:\.0{1,})?)$/;
        if (coordinatesPattern.test(manualCoordinates)) {
            setManualCoordinatesError(false);
            const [lat, lng] = manualCoordinates.split("/").map(parseFloat);
            const newLatLng = new LatLng(lat, lng);
            setObservationPosition(newLatLng);
            setMapCenter([lat, lng]);
        } else {
            setManualCoordinatesError(true);
        }
    };

    return (
        <>
            <TextField
                margin="dense"
                error={manualCoordinatesError}
                helperText={
                    manualCoordinatesError
                        ? 'Vennligst fyll inn koordinater riktig (eks: "63.4/10.4")'
                        : ""
                }
                id="koordinater"
                label="Legg inn koordinater manuelt"
                placeholder="breddegrad/lengdegrad"
                type="text"
                fullWidth
                variant="standard"
                value={manualCoordinates}
                onChange={handleManualCoordinatesChange}
            />
            <Button onClick={handleConfirmManualCoordinates}>
                <Typography
                    color={mode === "light" ? "primary" : "primary.light"}
                >
                    Bekreft koordinater
                </Typography>
            </Button>
        </>
    );
};
