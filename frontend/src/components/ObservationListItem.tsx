import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useState } from "react";
import "leaflet/dist/leaflet.css";
import { ObservationDisplay } from "./ObservationDisplay";

interface Props {
  observation: {
    id: number;
    observerName: string;
    date: string;
  };
}

/**
 * A React functional component for a user observation object, displayed as a list element.
 *
 * @param observation The UserObservation object to display
 *
 * @returns A React functional component
 */
export const ObservationListItem = ({ observation }: Props) => {
  const [expandedInfoOpen, setExpandedInfoOpen] = useState(false);
  const originalDateString = observation.date;
  const [year, month, day] = originalDateString.split('.');
  const reformattedDateString = `${day}.${month}.${year}`;

  return (
    <Box>
      <List sx={{ width: "90%", mx: "auto" }} aria-label="mailbox folders">
        <ListItemButton onClick={() => setExpandedInfoOpen(true)}>
          <ListItemText primary={reformattedDateString} />
          <ListItemIcon>{observation.observerName}</ListItemIcon>
        </ListItemButton>
        <Divider />
      </List>
      <ObservationDisplay
        observationId={observation.id}
        displayVisible={expandedInfoOpen}
        setDisplayVisible={setExpandedInfoOpen}
      />
    </Box>
  );
};
