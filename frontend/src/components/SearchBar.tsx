import React from "react";
import {
  Box,
  IconButton,
  InputAdornment,
  TextField,
  styled,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { flame } from "../utils/colorPalette";
import { CustomButton } from "./CustomButton";
import { useRecoilState, useSetRecoilState } from "recoil";
import { activeSearchState, selectedSearchState } from "../states/searchState";
import { checkboxGenusState, checkboxRiskLevelState } from "../states/filterState";
import { selectedSortState } from "../states/sortState";
import { useNavigate } from "react-router-dom";
import { isContinuousSearchActiveState } from "../states/searchState";

const StyledTextField = styled(TextField)({
  "& label.Mui-focused": {
    color: flame,
  },
});

/**
 * A defined React functional component for the searchbar of the mushroom website
 *
 * Uses a Recoil state to save its value.
 *
 * @returns A styled React functional component for a searchbar and a button
 */ export const SearchBar = () => {
   const navigate = useNavigate();
  const setActiveSearch = useSetRecoilState(activeSearchState);
  const [selectedSearch, setSelectedSearch] = useRecoilState(selectedSearchState);
  const setCheckboxGenus = useSetRecoilState(checkboxGenusState);
  const setCheckboxRiskLevel = useSetRecoilState(checkboxRiskLevelState);
  const setSelectedSort = useSetRecoilState(selectedSortState);
  const isContinuousSearchActive = useRecoilState(isContinuousSearchActiveState);

  function clearSearchParameters() {
    setSelectedSearch("");
    setCheckboxGenus({});
    setCheckboxRiskLevel({});
    setSelectedSort("");
  }

  const handleSearchInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSelectedSearch(event.target.value);
  };

  /**
   * Issues to query to the backend with the searchbar value as a parameter and
   * navigates to the search results page
   */
  const handleSearchClick = () => {
    setActiveSearch(selectedSearch);
    if (selectedSearch.length === 0) {
      clearSearchParameters();
    }
    navigate("/searchresults");
    window.scrollTo({ top: 0 });
  };

  const handleClearSearchClick = () => {
    setSelectedSearch("");
    if (isContinuousSearchActive) {
      setActiveSearch("");
    }
  };

  const handleSearchKeyDown = (event: { key: string }) => {
    if (event.key === "Enter") {
      handleSearchClick()
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
      }}
    >
      <StyledTextField
        label="Søk etter sopp"
        type="text"
        variant="filled"
        fullWidth
        onChange={handleSearchInputChange}
        value={selectedSearch}
        onKeyDown={handleSearchKeyDown}
        InputProps={{
          endAdornment: (
            <InputAdornment
              position="end"
              sx={{
                position: "absolute",
                right: "3px",
              }}
            >
              {selectedSearch && (
                <IconButton onClick={handleClearSearchClick}>
                  <ClearIcon />
                </IconButton>
              )}
            </InputAdornment>
          ),
        }}
      />
      <CustomButton
        label={selectedSearch.length === 0 ? "Se alle" : "Søk"}
        sx={{
          px: "20px",
          ml: "10px",
        }}
        onClick={handleSearchClick}
      />
    </Box>
  );
};
