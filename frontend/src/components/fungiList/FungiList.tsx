import { Box, Typography } from "@mui/material";
import { FungiCard } from "./FungiListCard";
import { useRecoilState, useRecoilValue } from "recoil";
import {
    activeGenusState,
    activeRiskLevelState,
} from "../../states/filterState";
import { NewObservationForm } from "../observationForm/NewObservationForm";
import {
    selectedFungusIdForObservationState,
    selectedFungusNameForObservationState,
} from "../../states/observationInputState";
import { useEffect, useState } from "react";
import { activeSearchState } from "../../states/searchState";
import { useQuery } from "@apollo/client";
import { activeSortState } from "../../states/sortState";
import {
    FungusFromListData,
    GET_FUNGI_FOR_LIST,
} from "../../api/fungusQueries";
import { CustomButton } from "../utilComponents/CustomButton";
import { CustomLoadButton } from "../utilComponents/CustomLoadButton";
import {
    selectedBatchSizeState,
    activeBatchSizeState,
    isAdvancedSearchVisibleState,
} from "../../states/searchState";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { AdvancedSearchOptions } from "./AdvancedSearchOptions";
import { SearchMatchCountDisplay } from "./SearchMatchCountDisplay";
import { useUpdateActiveSearchParams } from "../../hooks/useUpdateActiveSearchParams";
import { sortDictionary } from "../../utils/sortOptions";
import { FungiListFooterButtons } from "./FungiListFooterButtons";

/**
 * A React functional component for displaying list of fungi cards
 *
 * @returns A React functional component for a list of fungi cards
 */
export const FungiList = () => {
    const activeSearch = useRecoilValue(activeSearchState);
    const activeGenus = useRecoilValue(activeGenusState);
    const activeRiskLevel = useRecoilValue(activeRiskLevelState);
    const activeSort = useRecoilValue(activeSortState);

    const [isNewObservationFormVisible, setIsNewObservationFormVisible] =
        useState(false);
    const selectedFungusIdForObservation = useRecoilValue(
        selectedFungusIdForObservationState
    );
    const selectedFungusNameForObservation = useRecoilValue(
        selectedFungusNameForObservationState
    );
    const isAdvancedSearchVisible = useRecoilValue(
        isAdvancedSearchVisibleState
    );
    const [selectedBatchSize] = useRecoilState(selectedBatchSizeState);
    const activeBatchSize = useRecoilValue(activeBatchSizeState);
    const { isScreenMinimumMedium } = useScreenBreakPoints();

    const { loading, error, data, fetchMore } = useQuery(GET_FUNGI_FOR_LIST, {
        variables: {
            search: activeSearch,
            genus: activeGenus,
            riskLevel: activeRiskLevel,
            first: activeBatchSize,
            offset: 0,
            orderBy: sortDictionary[activeSort]
                ? sortDictionary[activeSort][1]
                : undefined,
            order: sortDictionary[activeSort]
                ? sortDictionary[activeSort][0]
                : undefined,
        },
    });

    const listData =
        data && data.getFungiForList
            ? data.getFungiForList
            : {
                  fungiList: [],
                  matches: 0,
              };

    const { fungiList, matches } = listData;
    const isThereMoreToLoad = fungiList.length < matches;
    const [canLoadMore, setCanLoadMore] = useState(isThereMoreToLoad);
    useUpdateActiveSearchParams();

    useEffect(() => {
        if (listData) {
            setCanLoadMore(isThereMoreToLoad);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [listData]);

    /**
     * Handles additional loading of fungus objects when more search results are requested
     */
    const handleLoadMore = () => {
        if (canLoadMore && !loading) {
            const newOffset = fungiList.length;
            fetchMore({
                variables: {
                    offset: newOffset,
                    first: selectedBatchSize,
                    orderBy: sortDictionary[activeSort]
                        ? sortDictionary[activeSort][1]
                        : undefined,
                    order: sortDictionary[activeSort]
                        ? sortDictionary[activeSort][0]
                        : undefined,
                },
                updateQuery: (prev, { fetchMoreResult }) => {
                    if (!fetchMoreResult) return prev; // Ensure fetchMoreResult is not null

                    const updatedFungiList = [
                        ...prev.getFungiForList.fungiList, // Merge previous data
                        ...fetchMoreResult.getFungiForList.fungiList, // Merge new data
                    ];

                    return {
                        getFungiForList: {
                            ...prev.getFungiForList,
                            fungiList: updatedFungiList, // Update the merged list
                        },
                    };
                },
            });
        }
    };

    return (
        <Box
            sx={{
                mb: 12,
                pt: (() => {
                    if (isAdvancedSearchVisible) {
                        return isScreenMinimumMedium ? "85px" : "65px";
                    } else {
                        return isScreenMinimumMedium ? "45px" : "25px";
                    }
                })(),
                display: "flex",
                minWidth: "100vw",
                justifyContent: "center",
            }}
        >
            {isAdvancedSearchVisible && <AdvancedSearchOptions />}
            <Box
                sx={{
                    display: "flex",
                    position: "absolute",
                    justifyContent: "center",
                    flexDirection: "column",
                }}
            >
                <SearchMatchCountDisplay numberOfMatches={matches} />
                <Box
                    sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        maxWidth: "1300px",
                        flex: "1",
                        pb: 12,
                    }}
                >
                    {fungiList.length > 0 ? (
                        fungiList.map((fungus: FungusFromListData) => (
                            <FungiCard
                                key={`Fungus-${fungus.id}`}
                                fungus={fungus}
                                setIsNewObservationFormVisible={
                                    setIsNewObservationFormVisible
                                }
                            />
                        ))
                    ) : error ? (
                        <Typography
                            color="textSecondary"
                            sx={{ px: 4, textAlign: "left" }}
                        >
                            Det skjedde en feil ved henting av sopper:{" "}
                            {error.message}
                        </Typography>
                    ) : null}
                    <NewObservationForm
                        fungusId={selectedFungusIdForObservation}
                        fungusName={selectedFungusNameForObservation}
                        displayVisible={isNewObservationFormVisible}
                        setDisplayVisible={setIsNewObservationFormVisible}
                    />
                    <Box sx={{ pt: 2, minWidth: "100%" }}>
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
            <FungiListFooterButtons />
        </Box>
    );
};
