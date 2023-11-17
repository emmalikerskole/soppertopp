import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { FungiCard } from "./FungiListCard";
import { useRecoilState, useRecoilValue } from "recoil";
import {
  selectedGenusState,
  selectedRiskLevelState,
  activeGenusState,
  activeRiskLevelState,
} from "../states/filterState";
import { NewObservationForm } from "./NewObservationForm";
import {
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { useEffect, useState } from "react";
import {
  isSearchActivationAutoState,
  selectedSearchState,
  activeSearchState,
} from "../states/searchState";
import { FilterButtonGenus } from "./FilterButtonGenus";
import { FilterButtonRiskLevel } from "./FilterButtonRiskLevel";
import SortButton from "./SortButton";
import { useQuery } from "@apollo/client";
import { selectedSortState, activeSortState } from "../states/sortState";
import { FungusFromListData, GET_FUNGI_FOR_LIST } from "../api/fungusQueries";
import { CustomButton } from "./CustomButton";
import { CustomLoadButton } from "./CustomLoadButton";
import { useThemeContext } from "../hooks/useThemeContext";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import PlaylistRemoveIcon from "@mui/icons-material/PlaylistRemove";
import QueryStatsRoundedIcon from "@mui/icons-material/QueryStatsRounded";
import {
  selectedBatchSizeState,
  activeBatchSizeState,
  isAdvancedSearchVisibleState
} from "../states/searchState";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";

/**
 * A React functional component for displaying list of fungi cards
 *
 * @returns A React functional component for a list of fungi cards
 */
export default function FungiList() {
  const selectedSearch = useRecoilValue(selectedSearchState);
  const selectedGenus = useRecoilValue(selectedGenusState);
  const selectedRiskLevel = useRecoilValue(selectedRiskLevelState);
  const selectedSort = useRecoilValue(selectedSortState);

  const [activeSearch, setActiveSearch] = useRecoilState(activeSearchState);
  const [activeGenus, setActiveGenus] = useRecoilState(activeGenusState);
  const [activeRiskLevel, setActiveRiskLevel] =
    useRecoilState(activeRiskLevelState);
  const [activeSort, setActiveSort] = useRecoilState(activeSortState);

  const [isNewObservationFormVisible, setIsNewObservationFormVisible] =
    useState(false);
  const selectedFungusIdForObservation = useRecoilValue(
    selectedFungusIdForObservationState,
  );
  const selectedFungusNameForObservation = useRecoilValue(
    selectedFungusNameForObservationState,
  );
  const [isToTopButtonVisible, setIsToTopButtonVisible] = useState(false);
  const [isAdvancedSearchVisible, setisAdvancedSearchVisible] = useRecoilState(isAdvancedSearchVisibleState);
  const isSearchActivationAuto = useRecoilValue(isSearchActivationAutoState);
  const [selectedBatchSize] = useRecoilState(selectedBatchSizeState);
  const [activeBatchSize, setActiveBatchSize] =
    useRecoilState(activeBatchSizeState);
  const { isScreenMinimumMedium } = useScreenBreakPoints();

  const { theme } = useThemeContext();

  const sortDictionary: {
    [key: string]: string[];
    Standard: string[];
    "Navn A-Å": string[];
    "Navn Å-A": string[];
    "Latin A-Å": string[];
    "Latin Å-A": string[];
    "Risiko A-Å": string[];
    "Risiko Å-A": string[];
  } = {
    Standard: ["", ""],
    "Navn A-Å": ["asc", "name"],
    "Navn Å-A": ["desc", "name"],
    "Latin A-Å": ["asc", "latinName"],
    "Latin Å-A": ["desc", "latinName"],
    "Risiko A-Å": ["asc", "riskLevel"],
    "Risiko Å-A": ["desc", "riskLevel"],
  };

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
  const hasNext = fungiList.length < matches;
  const [canLoadMore, setCanLoadMore] = useState(hasNext);

  useEffect(() => {
    if (listData) {
      setCanLoadMore(hasNext);
    }
  }, [listData]);

  function updateActiveSearchParameters() {
    setActiveSearch(selectedSearch);
    setActiveGenus(selectedGenus);
    setActiveRiskLevel(selectedRiskLevel);
    setActiveSort(selectedSort);
    setActiveBatchSize(selectedBatchSize);
  }

  useEffect(() => {
    if (isSearchActivationAuto) {
      updateActiveSearchParameters();
    }
  }, [selectedGenus, selectedRiskLevel, selectedSort, isSearchActivationAuto]);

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

  const goToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const scrollPositionToShowButton = 1500;
    const handleScroll = () => {
      setIsToTopButtonVisible(window.scrollY > scrollPositionToShowButton);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleSettings = () => {
    if (isAdvancedSearchVisible) {
      window.scrollBy(0, -40);
    } else {
      window.scrollBy(0, 40);
    }
    setisAdvancedSearchVisible(!isAdvancedSearchVisible);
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
      {isAdvancedSearchVisible && (
        <Box
          sx={{
            display: "flex",
            position: "fixed",
            gap: "1px",
            justifyContent: "center",
            width: "100vw",
            left: 0,
            zIndex: 1,
          }}
        >
          <FilterButtonGenus />
          <FilterButtonRiskLevel />
          <SortButton />
        </Box>
      )}
      <Box
        sx={{
          display: "flex",
          position: "absolute",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pt: 7,
            pb: 1,
            flex: "1",
          }}
        >
          <QueryStatsRoundedIcon
            sx={{ mr: 0.8, mb: 0.2, color: "textSecondary" }}
          />
          <Typography color={"textSecondary"} sx={{ textAlign: "left" }}>
            {matches === 0
              ? "Ingen sopper funnet"
              : matches === 1
              ? "Søket fant 1 sopp"
              : `Søket fant ${matches} sopper`}
          </Typography>
        </Box>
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
                setIsNewObservationFormVisible={setIsNewObservationFormVisible}
              />
            ))
          ) : error ? (
            <Typography color="textSecondary" sx={{ px: 4, textAlign: "left" }}>
              Det skjedde en feil ved henting av sopper: {error.message}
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
              <CustomButton label="Last flere" onClick={handleLoadMore} />
            ) : null}
            {loading && (
              <CustomLoadButton label="Laster..." onClick={handleLoadMore} />
            )}
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          position: "fixed",
          bottom: 30,
          left: "50vw",
          transform: "translateX(-50%)",
          zIndex: 20,
          gap: "15px",
        }}
      >
        <Tooltip
          arrow
          title={
            isAdvancedSearchVisible
              ? "Skjul filter og sortering"
              : "Vis filter og sortering"
          }
        >
          <IconButton
            onClick={toggleSettings}
            sx={{
              backgroundColor: theme.palette.primary.main,
              ":hover": {
                backgroundColor: theme.palette.secondary.main,
              },
            }}
          >
            {isAdvancedSearchVisible ? (
              <PlaylistRemoveIcon sx={{ color: "white" }} />
            ) : (
              <TuneRoundedIcon sx={{ color: "white" }} />
            )}
          </IconButton>
        </Tooltip>
        {isToTopButtonVisible && (
          <Tooltip arrow title={"Gå til toppen av siden"}>
            <IconButton
              onClick={goToTop}
              sx={{
                backgroundColor: theme.palette.primary.main,
                ":hover": {
                  backgroundColor: theme.palette.secondary.main,
                },
              }}
            >
              <ArrowUpwardRoundedIcon sx={{ color: "white" }} />
            </IconButton>
          </Tooltip>
        )}
      </Box>
    </Box>
  );
}
