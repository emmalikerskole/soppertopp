import { Box, Typography } from "@mui/material";
import { FungiCard } from "./FungiListCard";
import { useRecoilState, useRecoilValue } from "recoil";
import { fungiListState, visibleCardsState } from "../states/fungiListState";
import { CustomButton } from "./CustomButton";

/**
 * A React functional component for displaying list of fungi cards
 *
 * @returns A React functional component for a list of fungi cards
 */
export default function FungiList() {
  const fungiList = useRecoilValue(fungiListState);
  const [visibleCards, setVisibleCards] = useRecoilState(visibleCardsState);

  const loadMoreCards = () => {
    const newVisibleCards = visibleCards + 24; // Increase the number of visible cards
    setVisibleCards(newVisibleCards);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          width: "100%",
        }}
      >
        {fungiList.slice(0, visibleCards).map((fungus, index) => (
          <FungiCard key={index} fungus={fungus} />
        ))}
      </Box>
      {visibleCards < fungiList.length && (
        <CustomButton label="Last flere" onClick={loadMoreCards} />
      )}
      {fungiList.length < 1 && (
        <Typography sx={{ mt: 5 }} variant="h5">
          Søket ga ingen treff
        </Typography>
      )}
    </Box>
  );
}
