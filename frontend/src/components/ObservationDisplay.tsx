import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { UserObservation } from "../utils/userObservationsData";
import CloseIcon from "@mui/icons-material/Close";
import { flame } from "../utils/colorPalette";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { ImageDisplay } from "./ImageDisplay";
import { useState } from "react";

interface Props {
  observation: UserObservation;
  displayVisible: boolean;
  setDisplayVisible: (a: boolean) => void;
}

/**
 * A React functional component for a dialog box displaying a user observtion of a fungi.
 * Displays basic information, an image, and a Leaflet map with the location of the observation.
 *
 * @param observation A UserObservation object
 * @param displayVisible A boolean denoting whether the dialog box should be visible or not
 * @param setDisplayVisible A callback function setting the displayVisible boolean
 *
 * @returns A React functional component
 */
export const ObservationDisplay = ({
  observation,
  displayVisible,
  setDisplayVisible,
}: Props) => {
  const coordinates = {
    lat: parseFloat(observation.coordinates.lat),
    lng: parseFloat(observation.coordinates.long),
  };
  const { isScreenMinimumSmall } = useScreenBreakPoints();
  const [imageDisplayVisible, setImageDisplayVisible] = useState(false);

  return (
    <Dialog
      open={displayVisible}
      onClose={() => setDisplayVisible(false)}
      fullWidth={true}
    >
      <DialogTitle sx={{ mr: 4, mt: 1 }}>
        Observasjon av {observation.speciesName}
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
      <DialogContent sx={{ overflow: "visible"}}>
        <Typography color={flame} variant="body2">
          {observation.authorName}, {observation.date}
        </Typography>
      </DialogContent>
      <DialogContent dividers sx={{ py: 5, overflowY: "scroll"}}>
        <Typography variant="body2">{observation.description}</Typography>
      </DialogContent>
      <Box sx={{ display: isScreenMinimumSmall ? "flex" : "block" }}>
        <Tooltip title="Klikk for å åpne fullvisning" arrow placement="top">
          <img
            src={`/observationImages/${observation.observationId}.jpg`}
            alt="Bilde av observasjonen"
            onClick={() => setImageDisplayVisible(true)}
            style={{
              objectFit: "cover",
              width: isScreenMinimumSmall ? "50%" : "100%",
              height: "200px",
              cursor: "pointer",
            }}
          />
        </Tooltip>
        {/* Leaflet map */}
        <MapContainer
          center={coordinates}
          zoom={10}
          style={{
            width: isScreenMinimumSmall ? "50%" : "100%",
            height: "200px",
          }}
          >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          <Marker position={coordinates}></Marker>
        </MapContainer>
      </Box>
      <ImageDisplay
        altText={"Bilde av observasjonen"}
        imageUrl = {`/observationImages/${observation.observationId}.jpg`}
        displayVisible={imageDisplayVisible}
        setDisplayVisible={setImageDisplayVisible}
      />
    </Dialog>
  );
};
