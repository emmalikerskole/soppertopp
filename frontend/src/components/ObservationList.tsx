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
import { battleshipGray } from "../utils/colorPalette";
import { ObservationsMap } from "./ObservationsMap";
import { NewObservationForm } from "./NewObservationForm";
import { useEffect, useState } from "react";
import {
  GET_OBSERVATIONS_FOR_LIST,
  GetObserVationsForListReturnData,
} from "../api/observationQueries";
import { useQuery } from "@apollo/client";
import { CustomButton } from "./CustomButton";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";
import { CustomLoadButton } from "./CustomLoadButton";
import { observationsBatchSizeState } from "../states/observationsListState";
import { useRecoilState } from "recoil";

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
  const [observationsBatchSize] = useRecoilState(observationsBatchSizeState);
  // const [observationsBatchSize, setObservationsBatchSize] = useRecoilState(observationsBatchSizeState);
  // const [observationsOffset, setObservationsOffset] = useRecoilState(observationsOffsetState);
  const { loading, error, data, fetchMore, refetch } = useQuery(
    GET_OBSERVATIONS_FOR_LIST,
    {
      variables: {
        fungusId: fungusId,
        first: observationsBatchSize,
        offset: 0,
        order: "desc",
      },
    },
  );

  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const listData: GetObserVationsForListReturnData = data;
  const [canLoadMore, setCanLoadMore] = useState(true);

  useEffect(() => {
    if (
      listData &&
      listData.getObservationsOfFungiId.length < observationsBatchSize
    ) {
      setCanLoadMore(false);
    }
  }, [observationsBatchSize, listData]);

  const handleLoadMore = () => {
    if (listData && listData.getObservationsOfFungiId) {
      const newOffset = listData.getObservationsOfFungiId.length;
      fetchMore({
        variables: {
          offset: newOffset,
          order: order,
        },
        updateQuery: (prev, { fetchMoreResult }) => {
          if (
            fetchMoreResult.getObservationsOfFungiId.length <
            observationsBatchSize
          ) {
            setCanLoadMore(false);
            if (fetchMoreResult.getObservationsOfFungiId.length === 0) {
              return prev;
            }
          }
          return Object.assign({}, prev, {
            getObservationsOfFungiId: [
              ...prev.getObservationsOfFungiId,
              ...fetchMoreResult.getObservationsOfFungiId,
            ],
          });
        },
      });
    }
  };

  const handleOrderChange = (newOrder: "asc" | "desc") => {
    setOrder(newOrder);
    // Manually refetch the data to clear the previous data
    const newBatchSize = Math.max(
      observationsBatchSize,
      listData.getObservationsOfFungiId.length,
    );
    refetch({ fungusId, first: newBatchSize, offset: 0, order: newOrder });
    setCanLoadMore(true);
  };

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
          backgroundColor: "white",
          paddingY: "25px",
          maxHeight: "395px",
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
