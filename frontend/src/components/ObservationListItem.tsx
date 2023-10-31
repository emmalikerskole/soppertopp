import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import { UserObservation } from "../utils/userObservationsData";
import { useState } from "react";
import "leaflet/dist/leaflet.css";
import { ObservationDisplay } from "./ObservationDisplay";

interface Props {
  observation: UserObservation;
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

  return (
    <Box>
      <Tooltip title="Klikk for å lese mer om observasjonen" arrow>
        <List sx={{ width: "90%", mx: "auto" }} aria-label="mailbox folders">
          <ListItemButton onClick={() => setExpandedInfoOpen(true)}>
            <ListItemText
              primary={observation.date}
              secondary={observation.authorName}
            />
            <ListItemIcon>{observation.county}</ListItemIcon>
          </ListItemButton>
          <Divider />
        </List>
      </Tooltip>
      <ObservationDisplay
        observation={observation}
        displayVisible={expandedInfoOpen}
        setDisplayVisible={setExpandedInfoOpen}
      />
    </Box>
  );
};
