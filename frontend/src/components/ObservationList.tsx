import { Box, ButtonGroup, IconButton, Tooltip, Typography } from "@mui/material";
import { ObservationListItem } from "./ObservationListItem";
import AddIcon from "@mui/icons-material/Add";
import PublicIcon from "@mui/icons-material/Public";
import { battleshipGray } from "../utils/colorPalette";
import { ObservationsMap } from "./ObservationsMap";
import { NewObservationForm } from "./NewObservationForm";
import { useState } from "react";
import { useRecoilValue } from "recoil";
import { observationsState } from "../states/observationInputState";
import dayjs from "dayjs";

interface Props {
  fungusId: string;
  fungusName: string;
}

/**
 * A React functional component for a list of observations for a particular fungi species
 *
 * @param fungusId The ID of the fungi species to display observations for
 *
 * @returns A React functional component
 */
export const ObservationList = ({ fungusId, fungusName }: Props) => {
  const observations = useRecoilValue(observationsState);
  const observationsToShow = observations
    .filter((o) => o.fungusId === fungusId)
    .sort((a, b) =>
      dayjs(a.date, "DD.MM.YYYY").isAfter(dayjs(b.date, "DD.MM.YYYY")) ? -1 : 1,
    );

  const [newObservationFormVisible, setNewObservationFormVisible] =
    useState(false);

  const [ObservationsMapVisible, setObservationsMapVisible] =
    useState(false);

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
        <ButtonGroup>
          <Tooltip title="Klikk for å åpne observasjonskart" arrow>
            <IconButton
              sx={{ marginRight: "7.5px" }}
              onClick={() => setObservationsMapVisible(true)}
              >
              <PublicIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Klikk for å melde et nytt funn" arrow>
            <IconButton
              sx={{ marginRight: "25px" }}
              onClick={() => setNewObservationFormVisible(true)}
              >
              <AddIcon />
            </IconButton>
          </Tooltip>
        </ButtonGroup>
        <ObservationsMap
          fungusName={fungusName}
          observations={observationsToShow}
          displayVisible={ObservationsMapVisible}
          setDisplayVisible={setObservationsMapVisible}
        />
        <NewObservationForm
          fungusId={fungusId}
          fungusName={fungusName}
          displayVisible={newObservationFormVisible}
          setDisplayVisible={setNewObservationFormVisible}
        />
      </Box>
      <Box
        sx={{
          width: "100%",
          backgroundColor: "white",
          paddingY: "25px",
          maxHeight: "450px",
          overflowY: "scroll",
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
