import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { FungiCard } from "./FungiListCard";
import { useRecoilState, useRecoilValue } from "recoil";
import { fungiListState, visibleCardsState } from "../states/fungiListState";
import { CustomButton } from "./CustomButton";
import { selectedGenusState } from "../states/checkboxState";
import FilterCheckbox from "./CheckboxForFilter";
import { NewObservationForm } from "./NewObservationForm";
import {
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { blackOlive, flame } from "../utils/colorPalette";
import { useEffect, useState } from "react";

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

  // Filter fungiList based on selected genera
  const filteredFungiList = fungiList.filter(
    (fungus) =>
      selectedGenera.length === 0 ||
      selectedGenera.includes(fungus.classification.genus),
  );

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
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <FilterCheckbox />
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
