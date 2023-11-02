import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { FungiCard } from "./FungiListCard";
import { useRecoilState, useRecoilValue } from "recoil";
import { fungiListState, visibleCardsState } from "../states/fungiListState";
import { CustomButton } from "./CustomButton";
import { selectedGenusState } from "../states/checkboxState";
import { NewObservationForm } from "./NewObservationForm";
import {
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { blackOlive, flame } from "../utils/colorPalette";
import { useEffect, useState } from "react";
import GenusFilterButton from "./FilterGenusButton";
import SortButton from "./SortButton";
import { sortState } from "../states/sortState";

/**
 * A React functional component for displaying list of fungi cards
 *
 * @returns A React functional component for a list of fungi cards
 */
export default function FungiList() {
  const fungiList = useRecoilValue(fungiListState);
  const [visibleCards, setVisibleCards] = useRecoilState(visibleCardsState);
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

  

  // Filter fungiList based on selected genera
  const filteredFungiList = fungiList.filter(
    (fungus) =>
      selectedGenera.length === 0 ||
      selectedGenera.includes(fungus.classification.genus),
  );

  // Add sorting logic
  if (sort === "1") {
    // Sort A-Å
    filteredFungiList.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sort === "2") {
    // Sort Å-A
    filteredFungiList.sort((a, b) => b.name.localeCompare(a.name));
  }


  const loadMoreCards = () => {
    const newVisibleCards = visibleCards + 24; // Increase the number of visible cards
    setVisibleCards(newVisibleCards);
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

  return (
    <Box sx={{ mb: 12 }}>
      <Box sx={{ mb: 2, 
                 display: "flex",
                 flexDirection: "row",
                 position: "fixed",
                 left: "50%",
                 transform: "translateX(-50%)",
                 zIndex: 1,
                 ":hover": {}, 
              }}>
        <div>
          <GenusFilterButton />
        </div>
        <div>
          <SortButton/>
        </div>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          width: "100%",
          pt: 10,
        }}
      >
        {filteredFungiList.slice(0, visibleCards).map((fungus, index) => (
          <FungiCard
            key={index}
            fungus={fungus}
            setIsNewObservationFormVisible={setIsNewObservationFormVisible}
          />
        ))}
      </Box>
      {visibleCards < filteredFungiList.length && (
        <Box sx={{ pt: 2 }}>
          <CustomButton label="Last flere" onClick={loadMoreCards} />
        </Box>
      )}
      {fungiList.length < 1 && (
        <Typography sx={{ mt: 5 }} variant="h5">
          Søket ga ingen treff
        </Typography>
      )}
      <NewObservationForm
        fungusId={selectedFungusIdForObservation}
        fungusName={selectedFungusNameForObservation}
        displayVisible={isNewObservationFormVisible}
        setDisplayVisible={setIsNewObservationFormVisible}
      />
      {isToTopButtonVisible && (
        <Tooltip title={"Gå til toppen av siden"}>
          <IconButton
            onClick={goToTop}
            sx={{
              backgroundColor: flame,
              position: "fixed",
              bottom: 30,
              left: "50%",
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

