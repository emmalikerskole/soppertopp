import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { UserObservation } from "../utils/userObservationsData";
import { useState } from "react";
import "leaflet/dist/leaflet.css";
import { ObservationDisplay } from "./ObservationDisplay";

interface Props {
  observation: UserObservation;
}

export const ObservationListItem = ({ observation }: Props) => {
  const [expandedInfoOpen, setExpandedInfoOpen] = useState(false);

  return (
    <Box>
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
      <ObservationDisplay
        observation={observation}
        displayVisible={expandedInfoOpen}
        setDisplayVisible={setExpandedInfoOpen}
      />
    </Box>
  );
};
