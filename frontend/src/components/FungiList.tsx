import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { FungiCard } from "./FungiListCard";
import { useRecoilState, useRecoilValue } from "recoil";
import { selectedGenusState } from "../states/filterState";
import { NewObservationForm } from "./NewObservationForm";
import {
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { battleshipGray, blackOlive, flame } from "../utils/colorPalette";
import { useEffect, useState } from "react";
import { searchBarState } from "../states/searchState";
import GenusFilterButton from "./FilterGenusButton";
import SortButton from "./SortButton";
import { useQuery } from "@apollo/client";
import { sortState } from "../states/sortState";
import {
  GET_FUNGI_FOR_LIST,
  GetFungiForListReturnData,
} from "../api/fungusQueries";
import { CustomButton } from "./CustomButton";
import { CustomLoadButton } from "./CustomLoadButton";

/**
 * A React functional component for displaying list of fungi cards
 *
 * @returns A React functional component for a list of fungi cards
 */
export default function FungiList() {
  const [searchBarValue] = useRecoilState(searchBarState);
  const selectedGenera = useRecoilValue(selectedGenusState);
  const [isNewObservationFormVisible, setIsNewObservationFormVisible] =
    useState(false);
  const selectedFungusIdForObservation = useRecoilValue(
    selectedFungusIdForObservationState,
  );
  const selectedFungusNameForObservation = useRecoilValue(
    selectedFungusNameForObservationState,
  );
  const [isToTopButtonVisible, setIsToTopButtonVisible] = useState(false);
  const sort = useRecoilValue(sortState);

  const sortDictionary: {
    [key: string]: string[];
    "": string[];
    "1": string[];
    "2": string[];
    "3": string[];
    "4": string[];
    "5": string[];
    "6": string[];
  } = {
    "": ["", ""],
    "1": ["asc", "name"],
    "2": ["desc", "name"],
    "3": ["asc", "latinName"],
    "4": ["desc", "latinName"],
    "5": ["asc", "riskLevel"],
    "6": ["desc", "riskLevel"],
  };

  const [batchSize] = useState(24);

  const { loading, error, data, fetchMore, refetch } = useQuery(
    GET_FUNGI_FOR_LIST,
    {
      variables: {
        search: searchBarValue,
        genus: selectedGenera,
        first: batchSize,
        offset: 0,
        orderBy: sortDictionary[sort] ? sortDictionary[sort][1] : undefined,
        order: sortDictionary[sort] ? sortDictionary[sort][0] : undefined,
      },
    },
  );

  const listData: GetFungiForListReturnData = data;
  const [canLoadMore, setCanLoadMore] = useState(true);

  useEffect(() => {
    if (listData && listData.getFungiForList.length < batchSize) {
      setCanLoadMore(false);
    } else {
      setCanLoadMore(true);
    }
  }, [batchSize, listData]);

  const handleLoadMore = () => {
    if (listData && listData.getFungiForList) {
      const newOffset = listData.getFungiForList.length;
      fetchMore({
        variables: {
          offset: newOffset,
          orderBy: sortDictionary[sort] ? sortDictionary[sort][1] : "name",
          order: sortDictionary[sort] ? sortDictionary[sort][0] : "asc",
        },
        updateQuery: (prev, { fetchMoreResult }) => {
          if (fetchMoreResult.getFungiForList.length < batchSize) {
            setCanLoadMore(false);
            if (fetchMoreResult.getFungiForList.length === 0) {
              return prev;
            }
          }
          return Object.assign({}, prev, {
            getFungiForList: [
              ...prev.getFungiForList,
              ...fetchMoreResult.getFungiForList,
            ],
          });
        },
      });
    }
  };

  useEffect(() => {
    if (sort) {
      const orderBy = sortDictionary[sort] ? sortDictionary[sort][1] : "name";
      const order = sortDictionary[sort] ? sortDictionary[sort][0] : "asc";
      refetch({
        selectedGenera,
        first: batchSize,
        offset: 0,
        orderBy: orderBy,
        order: order,
      });
      setCanLoadMore(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sort]);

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

  return (
    <Box sx={{ mb: 12, pt: "105px" }}>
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
        <GenusFilterButton />
        <SortButton />
      </Box>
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
            pt: 10,
            maxWidth: "1300px",
            flex: "1",
            pb: 12,
          }}
        >
          {listData && listData.getFungiForList.length > 0 ? (
            listData.getFungiForList.map((fungus) => (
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
      {isToTopButtonVisible && (
        <Tooltip title={"Gå til toppen av siden"}>
          <IconButton
            onClick={goToTop}
            sx={{
              backgroundColor: flame,
              position: "fixed",
              bottom: 30,
              left: "50vw",
              transform: "translateX(-50%)",
              zIndex: 20,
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
  );
}
