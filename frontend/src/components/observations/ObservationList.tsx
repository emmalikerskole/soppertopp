import { Box, List, Typography } from "@mui/material";
import { ObservationListItem } from "./ObservationListItem";
import { useEffect, useState } from "react";
import {
    GET_OBSERVATIONS_FOR_LIST,
    ObservationFromListData,
} from "../../api/observationQueries";
import { useQuery } from "@apollo/client";
import { CustomButton } from "../utilComponents/CustomButton";
import { CustomLoadButton } from "../utilComponents/CustomLoadButton";
import { useThemeContext } from "../../hooks/useThemeContext";
import { ObservationListHeader } from "./ObservationListHeader";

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
        }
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
                        ...fetchMoreResult.getObservationsOfFungiId
                            .observations, // Merge new data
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
            <ObservationListHeader
                handleOrderChange={handleOrderChange}
                matches={matches}
                order={order}
                fungusName={fungusName}
                fungusId={fungusId}
            />
            <Box
                sx={{
                    width: "100%",
                    backgroundColor: theme.palette.background.paper,
                    paddingY: "25px",
                    maxHeight: "390px",
                    overflowY: "scroll",
                }}
            >
                {listData && observations.length > 0 ? (
                    <List
                        sx={{ width: "90%", mx: "auto" }}
                        aria-label="Observasjonsliste"
                    >
                        {observations.map(
                            (observation: ObservationFromListData) => (
                                <ObservationListItem
                                    key={`Observation-${observation.id}`}
                                    observation={observation}
                                />
                            )
                        )}
                    </List>
                ) : error ? (
                    <Typography
                        color="textSecondary"
                        sx={{ px: 4, textAlign: "left" }}
                    >
                        Det skjedde en feil ved henting av observasjoner:{" "}
                        {error.message}
                    </Typography>
                ) : (
                    <Typography
                        color="textSecondary"
                        sx={{ px: 4, textAlign: "left" }}
                    >
                        Det er enda ikke lagt inn noen observasjoner for denne
                        arten.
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
                            <CustomButton
                                label="Last flere"
                                onClick={handleLoadMore}
                            />
                        ) : null}
                        {loading && (
                            <CustomLoadButton
                                label="Laster..."
                                onClick={handleLoadMore}
                            />
                        )}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};
