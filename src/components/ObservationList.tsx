import { Box, IconButton, Typography } from "@mui/material";
import { userObservations } from "../utils/userObservationsData";
import { ObservationListItem } from "./ObservationListItem";
import AddIcon from "@mui/icons-material/Add";

interface Props {
  fungiId: string | undefined;
}

export const ObservationList = ({ fungiId }: Props) => {
  const observationsToShow = userObservations.filter(
    (o) => o.fungiId === fungiId,
  );

  return (
    <Box>
      <Box
        sx={{
          width: "100%",
          backgroundColor: "white",
          paddingTop: "25px",

          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Typography
          sx={{ paddingLeft: "25px", paddingTop: "5px" }}
          variant="h6"
        >
          Observasjoner
        </Typography>
        <IconButton sx={{ marginRight: "25px" }} onClick={() => {}}>
          {/* TODO: Add functinality to add an observation */}
          <AddIcon />
        </IconButton>
      </Box>
      <Box
        sx={{
          width: "100%",
          backgroundColor: "white",
          paddingY: "25px",
        }}
      >
        {observationsToShow.length > 0 ? (
          observationsToShow.map((observation) => (
            <ObservationListItem
              key={`Observation-${observation.observationId}`}
              observation={observation}
            />
          ))
        ) : (
          <Typography>
            Det er enda ikke lagt inn noen observasjoner for denne arten
          </Typography>
        )}
      </Box>
    </Box>
  );
};
