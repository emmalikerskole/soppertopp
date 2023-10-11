import { Box, IconButton, Typography } from "@mui/material";
import { userObservations } from "../utils/userObservationsData";
import { ObservationListItem } from "./ObservationListItem";
import AddIcon from "@mui/icons-material/Add";
import { battleshipGray } from "../utils/colorPalette";

interface Props {
  fungiId: string | undefined;
}

/**
 * A React functional component for a list of observations for a particular fungi species
 *
 * @param fungiId The ID of the fungi species to display observations for
 *
 * @returns A React functional component
 */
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
          <Typography color={battleshipGray} sx={{ px: 4, textAlign: "left" }}>
            Det er enda ikke lagt inn noen observasjoner for denne arten.
          </Typography>
        )}
      </Box>
    </Box>
  );
};
