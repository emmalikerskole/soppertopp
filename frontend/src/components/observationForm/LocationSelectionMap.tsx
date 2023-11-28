import { useEffect, useState } from "react";
import {
    MapContainer,
    Marker,
    TileLayer,
    useMap,
    useMapEvents,
} from "react-leaflet";
import { useRecoilState, useSetRecoilState } from "recoil";
import { LatLng } from "leaflet";
import MyLocationIcon from "@mui/icons-material/MyLocation";
import {
    locationInputErrorState,
    mapCenterState,
    observationPositionState,
} from "../../states/observationInputState";
import { Box, Button, Tooltip } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { markerIcon } from "../../utils/leafletMarkerIcon";
import { ManualCoordinatesInput } from "./ManualCoordinatesInput";

export const LocationSelectionMap = () => {
    const [observationPosition, setObservationPosition] = useRecoilState(
        observationPositionState
    );
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [mapCenter, setMapCenter] = useRecoilState(mapCenterState);
    const setLocationInputError = useSetRecoilState(locationInputErrorState);

    /**
     * Component with a Leaflet map and event handlers for adding a location marker. The user may
     * either click the map or press Enter when the map is in focus, to add a marker.
     *
     * @returns A React functional component
     */
    const MapEventComponent = () => {
        const map = useMap();

        useEffect(() => {
            map.panTo(mapCenter);
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [mapCenter]);

        useMapEvents({
            click: (e) => {
                const latlng = e.latlng;
                setObservationPosition(latlng);
                setLocationInputError(false);
                setMapCenter(latlng);
            },
            keydown: (e) => {
                const originalEvent = e.originalEvent as KeyboardEvent;
                if (originalEvent.key === "Enter") {
                    const center = map.getCenter();
                    setObservationPosition(center);
                    setLocationInputError(false);
                    setMapCenter(center);
                }
            },
        });

        return null;
    };

    /**
     * Function for getting the current location of the user, and setting the location input state
     * accordingly.
     */
    const handleGetCurrentLocation = () => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                const latlng = new LatLng(latitude, longitude);
                setObservationPosition(latlng);
                setMapCenter([latitude, longitude]);
                setLocationInputError(false);
            },
            (error) => {
                console.log(error);
                if (error.code === error.PERMISSION_DENIED) {
                    setSnackbarOpen(true);
                }
            }
        );
    };

    return (
        <Box
            sx={{
                position: "relative",
                width: "100%",
                height: "300px",
            }}
        >
            <Tooltip
                arrow
                title="Sett til nåværende posisjon"
                placement="right"
            >
                <Box
                    style={{
                        backgroundColor: "rgba(0,0,0, 0.2)",
                        width: "34px",
                        height: "34px",
                        position: "absolute",
                        bottom: "189px",
                        left: "10px",
                        zIndex: 1000,
                        borderRadius: "12%",
                    }}
                >
                    <Button
                        disableElevation
                        onClick={handleGetCurrentLocation}
                        aria-label="Sett koordinater til nåværende posisjon"
                        sx={{
                            backgroundColor: "#ffffff",
                            maxWidth: "30px",
                            maxHeight: "30px",
                            minWidth: "30px",
                            minHeight: "30px",
                            borderRadius: "7%",
                            margin: "2px",
                            color: "#000000",
                            ":hover": {
                                backgroundColor: "#f4f4f4",
                                color: "#535bf2",
                            },
                            zIndex: 9999,
                        }}
                    >
                        <MyLocationIcon fontSize="small" />
                    </Button>
                </Box>
            </Tooltip>
            <MapContainer
                center={[63.446827, 10.421906]}
                zoom={4}
                style={{
                    width: "100%",
                    height: "300px",
                }}
            >
                <MapEventComponent />
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {observationPosition && (
                    <Marker icon={markerIcon} position={observationPosition} />
                )}
            </MapContainer>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={3000}
                onClose={() => setSnackbarOpen(false)}
            >
                <Alert severity="error">
                    Du har ikke gitt tilgang til posisjonen din.
                </Alert>
            </Snackbar>
            <ManualCoordinatesInput />
        </Box>
    );
};
