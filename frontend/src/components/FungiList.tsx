import { Box, Button, IconButton, Snackbar, Tooltip, Typography } from "@mui/material";
import { FungiCard } from "./FungiListCard";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import { selectedGenusState, selectedRiskLevelState, 
  checkboxGenusState, checkboxRiskLevelState } from "../states/filterState";
import { NewObservationForm } from "./NewObservationForm";
import {
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { battleshipGray, blackOlive, flame } from "../utils/colorPalette";
import { useEffect, useState } from "react";
import { isContinuousSearchActiveState, selectedSearchState, activeSearchState } from "../states/searchState";
import FilterButtonGenus from "./FilterButtonGenus";
import FilterButtonRiskLevel from "./FilterButtonRiskLevel";
import SortButton from "./SortButton";
import { useQuery } from "@apollo/client";
import { selectedSortState } from "../states/sortState";
import {
  FungusFromListData,
  GET_FUNGI_FOR_LIST,
} from "../api/fungusQueries";
import { CustomButton } from "./CustomButton";
import { CustomLoadButton } from "./CustomLoadButton";
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import PlaylistRemoveIcon from '@mui/icons-material/PlaylistRemove';
import YoutubeSearchedForRoundedIcon from '@mui/icons-material/YoutubeSearchedFor';
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';
import SearchOffRoundedIcon from '@mui/icons-material/SearchOff';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import Alert from "@mui/material/Alert";
import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';

/**
 * A React functional component for displaying list of fungi cards
 *
 * @returns A React functional component for a list of fungi cards
 */
export default function FungiList() {
  const [selectedSearch, setSelectedSearch] = useRecoilState(selectedSearchState); 
  const selectedGenus = useRecoilValue(selectedGenusState);
  const setCheckboxGenus = useSetRecoilState(checkboxGenusState);
  const selectedRiskLevel = useRecoilValue(selectedRiskLevelState);
  const setCheckboxRiskLevel = useSetRecoilState(checkboxRiskLevelState);
  const [selectedSort, setSelectedSort] = useRecoilState(selectedSortState);

  const [activeSearch, setActiveSearch] = useRecoilState(activeSearchState);
  const [activeGenus, setActiveGenus] = useState(selectedGenus);
  const [activeRiskLevel, setActiveRiskLevel] = useState(selectedRiskLevel);
  const [activeSort, setActiveSort] = useState(selectedSort);

  const [isNewObservationFormVisible, setIsNewObservationFormVisible] =
    useState(false);
  const selectedFungusIdForObservation = useRecoilValue(
    selectedFungusIdForObservationState,
  );
  const selectedFungusNameForObservation = useRecoilValue(
    selectedFungusNameForObservationState,
  );
  const [isToTopButtonVisible, setIsToTopButtonVisible] = useState(false);
  const [isSettingsVisible, setIsSettingsVisible] = useState(true);
  const [isContinuousSearchActive, setIsContinuousSearchActive] = useRecoilState(isContinuousSearchActiveState);


  const sortDictionary: {
    [key: string]: string[];
    "Standard": string[];
    "Navn A-Å": string[];
    "Navn Å-A": string[];
    "Latin A-Å": string[];
    "Latin Å-A": string[];
    "Høy risiko": string[];
    "Lav risiko": string[];
  } = {
    "Standard": ["", ""],
    "Navn A-Å": ["asc", "name"],
    "Navn Å-A": ["desc", "name"],
    "Latin A-Å": ["asc", "latinName"],
    "Latin Å-A": ["desc", "latinName"],
    "Høy risiko": ["desc", "riskLevel"],
    "Lav risiko": ["asc", "riskLevel"],
  };

  const [batchSize] = useState(24);

  const { loading, error, data, fetchMore } = useQuery(
    GET_FUNGI_FOR_LIST,
    {
      variables: {
        search: activeSearch,
        genus: activeGenus,
        riskLevel: activeRiskLevel,
        first: batchSize,
        offset: 0,
        orderBy: sortDictionary[activeSort] 
          ? sortDictionary[activeSort][1] 
          : undefined,
        order: sortDictionary[activeSort] 
          ? sortDictionary[activeSort][0] 
          : undefined,
      },
    },
  );

  const listData = data && data.getFungiForList ? data.getFungiForList : {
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

  const [queryParametersChanged, setQueryParametersChanged] = useState(false);

  
  function updateActiveSearchParameters() {
    setActiveSearch(selectedSearch);
    setActiveGenus(selectedGenus);
    setActiveRiskLevel(selectedRiskLevel);
    setActiveSort(selectedSort);
  }

  const clearSearchParameters = () => {
    setSelectedSearch("");
    setCheckboxGenus({});
    setCheckboxRiskLevel({});
    setSelectedSort("");
  }

  useEffect(() => {
    if (isContinuousSearchActive) {
      updateActiveSearchParameters()
    } 
  }, [selectedGenus, selectedRiskLevel, selectedSort, isContinuousSearchActive]);

  useEffect(() => {
    setQueryParametersChanged(true);
  }, [activeSearch, activeGenus, activeRiskLevel]);


  const handleLoadMore = () => {
    if (canLoadMore && !loading) {
      const newOffset = fungiList.length;
      fetchMore({
        variables: {
          offset: newOffset,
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
    setIsSettingsVisible(!isSettingsVisible);
  };

  const toggleContinousSearch = () => {
    setIsContinuousSearchActive(!isContinuousSearchActive);
  };

  return (
    <Box sx={{ mb: 12, pt: "105px" }}>
      <Snackbar
        open={queryParametersChanged}
        // autoHideDuration={3000}
        onClose={() => setQueryParametersChanged(false)}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center"
         }} 
      >
        <Alert severity="info" sx={{backgroundColor: flame, alignItems: "center", height: "25px"}}   
        iconMapping={{
          info: <QueryStatsRoundedIcon sx={{ m: -1, color: "white" }} />
        }}>
          <Box sx={{ display: "flex"}}>

          <Typography variant="body2" sx={{ color: "#F0EAD6" }}>
            Søket fant
          </Typography>
          &nbsp;
          <Typography variant="body2" sx={{ color: "white" }}>  
            {matches} sopper!  
          </Typography>
          </Box>
        </Alert>
      </Snackbar>
      {isSettingsVisible && (
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          position: "fixed",
          gap: "1px",
          justifyContent: "center",
          width: "100vw",
          left: 0,
          zIndex: 1,
        }}
      >

        <Box sx={{    
          mt: 1, mr: 1, ml: 1,     
          height: "35px",
          minWidth: "35px",
          position: "relative",
        }}>
          <Tooltip 
          arrow
          title={isContinuousSearchActive 
            ? "Deaktiver kontinuerlig søk"
            : "Aktiver kontinuerlig søk"}>
            <IconButton
              onClick={toggleContinousSearch}
              sx={{
                position: "absolute",
                left: "0px",
                height: "35px",
                width: "35px",
                zIndex: 1,
                backgroundColor: flame,
                ":hover": {
                backgroundColor: blackOlive,

                },
              }}
              >
              {isContinuousSearchActive ? (
                <YoutubeSearchedForRoundedIcon fontSize="medium" sx={{ color: "white", position: "absolute", left: "4px" }} />
                ) : (
                <SearchOffRoundedIcon fontSize="medium" sx={{ color: "white" }} />
              )}
            </IconButton>
          </Tooltip>
          {!isContinuousSearchActive && (
            <Button variant="contained" onClick={updateActiveSearchParameters}
              sx={{
                position: "relative",
                display: "flex",
                left: "15px",
                mr: "15px",
                height: "35px",
                backgroundColor: flame,
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: blackOlive,
                  boxShadow: "none",
                },
                "&:active": {
                  boxShadow: "none",
                  backgroundColor: flame,
                },
                
              }}>
                
              <Typography
                variant="body2"  
                color={"#F0EAD6"}
                sx={{ pl: "10px", mr: "20px", textTransform: "none" }}
                >
                Bekreft valg
              </Typography>
              <SendRoundedIcon fontSize="small" sx={{ color: "white", position: "absolute", right: "6px"}} />
            </Button>
          )}
        </Box>

        <FilterButtonGenus />
        <FilterButtonRiskLevel />
        <SortButton />
        <Tooltip 
          arrow
          title= "Fjern alle søkeparametere">
            <IconButton
              onClick={clearSearchParameters}
              sx={{
                mt: 1, ml: 1, mr: 1,
                height: "35px",
                width: "35px",
                zIndex: 1,
                backgroundColor: flame,
                ":hover": {
                backgroundColor: blackOlive,

                },
              }}
              >
              <ClearRoundedIcon fontSize="medium" sx={{ color: "white" }} />
            </IconButton>
          </Tooltip>
      </Box>
      )}
      <Box
        sx={{
          display: "flex",
          position: "absolute",
          justifyContent: "center",
          width: "100vw",
          left: 0,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            pt: 7.5,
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
            <Typography
              color={battleshipGray}
              sx={{ px: 4, textAlign: "left" }}
            >
              Det skjedde en feil ved henting av sopper: {error.message}
            </Typography>
          ) : (
            <Typography
              color={battleshipGray}
              sx={{ px: 4, textAlign: "left" }}
            >
              Søket ga ingen treff
            </Typography>
          )}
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
        title={isSettingsVisible 
          ? "Skjul filter og sortering" 
          : "Vis filter og sortering"}>
          <IconButton
            onClick={toggleSettings}
            sx={{
              backgroundColor: flame,
              ":hover": {
                backgroundColor: blackOlive,
              },
            }}
            >
            {isSettingsVisible ? (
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
                backgroundColor: flame,
                ":hover": {
                  backgroundColor: blackOlive,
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
