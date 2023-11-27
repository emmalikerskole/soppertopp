import {
  Box,
  ButtonGroup,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { ObservationListItem } from "./ObservationListItem";
import AddIcon from "@mui/icons-material/Add";
import PublicIcon from "@mui/icons-material/Public";
import { ObservationsMap } from "./ObservationsMap";
import { NewObservationForm } from "./observationForm/NewObservationForm";
import { useEffect, useState } from "react";
import {
  GET_OBSERVATIONS_FOR_LIST,
  ObservationFromListData,
} from "../api/observationQueries";
import { useQuery } from "@apollo/client";
import { CustomButton } from "./utilComponents/CustomButton";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CustomLoadButton } from "./utilComponents/CustomLoadButton";
import { useThemeContext } from "../hooks/useThemeContext";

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
  const [newObservationFormVisible, setNewObservationFormVisible] =
    useState(false);
  const [observationsMapVisible, setObservationsMapVisible] = useState(false);
  const [batchSize] = useState(7);
  const { loading, error, data, fetchMore, refetch } = useQuery(
    GET_OBSERVATIONS_FOR_LIST,
    {
      variables: {
        fungusId: fungusId,
        first: batchSize,
        offset: 0,
        order: "desc",
      },
    },
  );
  const { theme } = useThemeContext();

  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const listData =
    data && data.getObservationsOfFungiId
      ? data.getObservationsOfFungiId
      : {
          observations: [],
          matches: 0,
        };

  const { observations, matches } = listData;
  const hasNext = observations.length < matches;
  const [canLoadMore, setCanLoadMore] = useState(hasNext);

  useEffect(() => {
    if (listData) {
      setCanLoadMore(hasNext);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [listData]);

  const handleLoadMore = () => {
    if (canLoadMore && !loading) {
      const newOffset = observations.length;
      fetchMore({
        variables: {
          offset: newOffset,
          order: order,
        },
        updateQuery: (prev, { fetchMoreResult }) => {
          if (!fetchMoreResult) return prev; // Ensure fetchMoreResult is not null

          const updatedObservationsList = [
            ...prev.getObservationsOfFungiId.observations, // Merge previous data
            ...fetchMoreResult.getObservationsOfFungiId.observations, // Merge new data
          ];

          return {
            getObservationsOfFungiId: {
              ...prev.getObservationsOfFungiId,
              observations: updatedObservationsList, // Update the merged list
            },
          };
        },
      });
    }
  };

  const handleOrderChange = (newOrder: "asc" | "desc") => {
    setOrder(newOrder);
    // Manually refetch the data to clear the previous data
    const newBatchSize = Math.max(batchSize, observations.length);
    refetch({ fungusId, first: newBatchSize, offset: 0, order: newOrder });
    if (listData && observations.length < batchSize) {
      setCanLoadMore(false);
    } else {
      setCanLoadMore(true);
    }
  };

  return (
    <Box>
      <Box
        sx={{
          width: "100%",
          backgroundColor: theme.palette.background.paper,
          paddingTop: "25px",
          display: "flex",
          justifyContent: "space-between",
          position: "relative",
        }}
      >
        <Typography
          color="textPrimary"
          sx={{ paddingLeft: "25px", paddingTop: "10px", fontSize: 18 }}
          variant="h2"
        >
          Observasjoner ({matches})
        </Typography>
        <ButtonGroup>
          {order === "asc" ? (
            <Tooltip title="Eldste dato først" arrow>
              <IconButton
                sx={{ marginRight: "7.5px" }}
                onClick={() => handleOrderChange("desc")}
              >
                <KeyboardArrowUp />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title="Nyeste dato først" arrow>
              <IconButton
                sx={{ marginRight: "7.5px" }}
                onClick={() => handleOrderChange("asc")}
              >
                <KeyboardArrowDown />
              </IconButton>
            </Tooltip>
          )}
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
          displayVisible={observationsMapVisible}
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
          backgroundColor: theme.palette.background.paper,
          paddingY: "25px",
          maxHeight: "395px",
          overflowY: "scroll",
        }}
      >
        {listData && observations.length > 0 ? (
          observations.map((observation: ObservationFromListData) => (
            <ObservationListItem
              key={`Observation-${observation.id}`}
              observation={observation}
            />
          ))
        ) : error ? (
          <Typography color="textSecondary" sx={{ px: 4, textAlign: "left" }}>
            Det skjedde en feil ved henting av observasjoner: {error.message}
          </Typography>
        ) : (
          <Typography color="textSecondary" sx={{ px: 4, textAlign: "left" }}>
            Det er enda ikke lagt inn noen observasjoner for denne arten.
          </Typography>
        )}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <Box sx={{ pt: 2 }}>
            {canLoadMore && !loading ? (
              <CustomButton label="Last flere" onClick={handleLoadMore} />
            ) : null}
            {loading && (
              <CustomLoadButton label="Laster..." onClick={handleLoadMore} />
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};
