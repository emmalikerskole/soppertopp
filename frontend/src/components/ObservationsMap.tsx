import {
  Box,
  Dialog,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import { UserObservation } from "../utils/userObservationsData";
import CloseIcon from "@mui/icons-material/Close";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ObservationDisplay } from "./ObservationDisplay";
import { useState } from "react";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";

interface Props {
  fungusName: string;
  observations: UserObservation[];
  displayVisible: boolean;
  setDisplayVisible: (a: boolean) => void;
}

/**
 * A React functional component for a dialog box displaying a map marked with all observations of a fungus.
 * Clicking on a marker opens a dialog box displaying the observation.
 * 
 * @param fungusName The name of the fungus to display observations for
 * @param observations An array of UserObservation objects
 * @param displayVisible A boolean denoting whether the dialog box should be visible or not
 * @param setDisplayVisible A callback function setting the displayVisible boolean
 * 
 * @returns A React functional component
 */
export const ObservationsMap = ({
  fungusName,
  observations,
  displayVisible,
  setDisplayVisible,
}: Props) => {
  // Set initial coordinates to the middle of Norway
  const initialCoordinates = {
    lat: parseFloat("65"),
    lng: parseFloat("17"),
  };
  const [clickedObservation, setClickedObservation] = useState<UserObservation>()
  const [expandedInfoOpen, setExpandedInfoOpen] = useState(false);
  const handleMarkerClick = (observation: UserObservation) => {
    setClickedObservation(observation);
    setExpandedInfoOpen(true);
  };
  const { isScreenMinimumSmall } = useScreenBreakPoints();

  return (
    <Dialog
      open={displayVisible}
      onClose={() => setDisplayVisible(false)}
      fullWidth={true}
      maxWidth = {isScreenMinimumSmall ? "lg" : "xl"} 
    >
      <DialogTitle>Observasjonskart for {fungusName}</DialogTitle>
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
      <Box sx={{ minHeight: "100%", minWidth: "100%", display: "block" }}>
        <MapContainer
          center={initialCoordinates}
          zoom= {isScreenMinimumSmall ? 5 : 4} 
          style={{
            width: "100%",
            height: "70vh",
            maxHeight: "1200px",
          }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {observations.map((observation, index) => (
            <Marker
              key={index}
              position={{
                lat: parseFloat(observation.coordinates.lat),
                lng: parseFloat(observation.coordinates.long),
              }}
              alt={`Observasjon av ${observation.speciesName}`}
              eventHandlers={{
                click: () => handleMarkerClick(observation)
              }}
            >
              <Tooltip>
                <div style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center"}}>
                <Typography variant= "body2" >
                  {observation.authorName} 
                </Typography>
                <Typography variant= "body2">
                  {observation.date} 
                </Typography>
                </div>
              </Tooltip>
            </Marker>
          ))}
        </MapContainer>
        {clickedObservation && (
          <ObservationDisplay
            observation={clickedObservation}
            displayVisible={expandedInfoOpen}
            setDisplayVisible={setExpandedInfoOpen}
          />
        )}
      </Box>
    </Dialog>
  );
};
