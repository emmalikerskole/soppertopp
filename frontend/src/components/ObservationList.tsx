import { Box, ButtonGroup, IconButton, Typography } from "@mui/material";
import { ObservationListItem } from "./ObservationListItem";
import AddIcon from "@mui/icons-material/Add";
import PublicIcon from "@mui/icons-material/Public";
import { battleshipGray } from "../utils/colorPalette";
import { ObservationsMap } from "./ObservationsMap";
import { NewObservationForm } from "./NewObservationForm";
import { useState } from "react";
import {
  GET_OBSERVATIONS_FOR_LIST,
  GetObserVationsForListReturnData,
} from "../api/observationQueries";
import { useQuery } from "@apollo/client";

interface Props {
  fungusId: number;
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
  const { error, data } = useQuery(GET_OBSERVATIONS_FOR_LIST, {
    variables: {
      fungusId: fungusId,
    },
  });

  const [newObservationFormVisible, setNewObservationFormVisible] =
    useState(false);

  const listData: GetObserVationsForListReturnData = data;

  const [ObservationsMapVisible, setObservationsMapVisible] = useState(false);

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
          <IconButton
            sx={{ marginRight: "7.5px" }}
            onClick={() => setObservationsMapVisible(true)}
          >
            <PublicIcon />
          </IconButton>
          <IconButton
            sx={{ marginRight: "25px" }}
            onClick={() => setNewObservationFormVisible(true)}
          >
            <AddIcon />
          </IconButton>
        </ButtonGroup>
        <ObservationsMap
          fungusName={fungusName}
          displayVisible={ObservationsMapVisible}
          setDisplayVisible={setObservationsMapVisible}
          fungusId={fungusId}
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
        {listData && listData.getObservationsOfFungiId.length > 0 ? (
          listData.getObservationsOfFungiId.map((observation) => (
            <ObservationListItem
              key={`Observation-${observation.id}`}
              observation={observation}
            />
          ))
        ) : error ? (
          <Typography color={battleshipGray} sx={{ px: 4, textAlign: "left" }}>
            Det skjedde en feil ved henting av observasjoner: {error.message}
          </Typography>
        ) : (
          <Typography color={battleshipGray} sx={{ px: 4, textAlign: "left" }}>
            Det er enda ikke lagt inn noen observasjoner for denne arten.
          </Typography>
        )}
      </Box>
    </Box>
  );
};
