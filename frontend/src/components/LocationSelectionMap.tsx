import { useState } from "react";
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
  observationPositionState,
} from "../states/observationInputState";
import { Box, Button, Tooltip } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { markerIcon } from "../utils/leafletMarkerIcon";

export const LocationSelectionMap = () => {
  const [observationPosition, setObservationPosition] = useRecoilState(
    observationPositionState,
  );
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const setLocationInputError = useSetRecoilState(locationInputErrorState);

  const MapEventComponent = () => {
    const map = useMap();

    useMapEvents({
      click: (e) => {
        const latlng = e.latlng;
        setObservationPosition(latlng);
        setLocationInputError(false);
      },
      keydown: (e) => {
        const originalEvent = e.originalEvent as KeyboardEvent;
        if (originalEvent.key === "Enter") {
          const center = map.getCenter();
          setObservationPosition(center);
          setLocationInputError(false);
        }
      },
    });

    return null;
  };

  const handleGetCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const latlng = new LatLng(latitude, longitude);
        setObservationPosition(latlng);
        setLocationInputError(false);
      },
      (error) => {
        console.log(error);
        if (error.code === error.PERMISSION_DENIED) {
          setSnackbarOpen(true);
        }
      },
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
      <Tooltip title="Sett til nåværende posisjon" placement="right">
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
            sx={{
              backgroundColor: "#ffffff",
              maxWidth: "30px",
              maxHeight: "30px",
              minWidth: "30px",
              minHeight: "30px",
              borderRadius: "7%",
              margin: "2px",
              color: "#000000",
              ":hover": { backgroundColor: "#f4f4f4", color: "#535bf2" },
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
    </Box>
  );
};
