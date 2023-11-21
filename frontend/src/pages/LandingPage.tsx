import { Box, Typography } from "@mui/material";
import { SearchBar } from "../components/SearchBar";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { useSetRecoilState } from "recoil";
import { selectedSearchState } from "../states/searchState";
import { useEffect } from "react";
import {
  checkboxGenusState,
  checkboxRiskLevelState,
} from "../states/filterState";
import { selectedSortState } from "../states/sortState";
import logo from "/logo.svg";

/**
 * A React functional component for the Landing page of the mushroom website
 *
 * Contains a logo, introductory information, and a searchbar.
 *
 * @returns A styled and responsive React functional component for the Landing page of the mushroom
 * website
 */
export const LandingPage = () => {
  const { isScreenMinimumMedium, isScreenMinimumLarge } =
    useScreenBreakPoints();
  const setSelectedSearch = useSetRecoilState(selectedSearchState);
  const setCheckboxGenus = useSetRecoilState(checkboxGenusState);
  const setCheckboxRiskLevel = useSetRecoilState(checkboxRiskLevelState);
  const setSelectedSort = useSetRecoilState(selectedSortState);

  function resetSearchParameters() {
    setSelectedSearch("");
    setCheckboxGenus({});
    setCheckboxRiskLevel({});
    setSelectedSort("");
  }

  useEffect(() => {
    resetSearchParameters();
  });

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img width={"70px"} src={logo} alt="Logo" />
        <Box
          sx={{
            p: "25px",
            borderRadius: "15px",
            mx: "auto",
            width: isScreenMinimumLarge
              ? "50%"
              : isScreenMinimumMedium
              ? "70%"
              : "90%",
          }}
        >
          <Typography
            fontSize={isScreenMinimumMedium ? 50 : 45 }
            variant="h1"
            fontFamily={"Times New Roman, serif"}
            sx={{ paddingBottom: "25px" }}
            color="textPrimary"
          >
            Velkommen til SoppErTopp
          </Typography>
          <Typography
            color="textPrimary"
            fontSize={isScreenMinimumMedium ? 20 : 15 }
            variant="body1"
            sx={{ mb: "40px" }}
          >
            Utforsk den rike soppbiologien i Norge, oppdag detaljert informasjon
            om ulike sopparter og bidra ved å rapportere dine egne funn!
          </Typography>
          <SearchBar />
          <Typography
            color="textSecondary"
            variant="body2"
            sx={{
              pt: "20px",
              pb: "10px",
            }}
          >
            Søk etter en spesifikk sopp, eller klikk "Se alle" for å se hele
            katalogen
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};
