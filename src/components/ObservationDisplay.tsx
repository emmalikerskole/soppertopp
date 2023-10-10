import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { UserObservation } from "../utils/userObservationsData";
import { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { flame } from "../utils/colorPalette";

interface Props {
  observation: UserObservation;
}

export const ObservationDisplay = ({ observation }: Props) => {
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
      <Dialog
        open={expandedInfoOpen}
        onClose={() => setExpandedInfoOpen(false)}
        fullWidth={true}
      >
        <DialogTitle>Observasjon av {observation.speciesName}</DialogTitle>
        <IconButton
          aria-label="close"
          onClick={() => setExpandedInfoOpen(false)}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent>
          <Typography color={flame} variant="body2">
            {observation.authorName}, {observation.date}
          </Typography>
        </DialogContent>
        <DialogContent dividers>
          <Typography variant="body2">{observation.description}</Typography>
        </DialogContent>
        <img
          src={`/images/${observation.fungiId}.jpg`}
          alt="Bilde av observasjonen"
          style={{
            objectFit: "cover",
            width: "250px",
            height: "200px",
            padding: "10px",
          }}
        />
      </Dialog>
    </Box>
  );
};
