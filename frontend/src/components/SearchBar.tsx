import React, { useEffect, useState } from "react";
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
import { useRecoilState } from "recoil";
import { searchBarState } from "../states/searchState";
import { useNavigate } from "react-router-dom";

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
  const [searchBarValue, setSearchBarValue] = useRecoilState(searchBarState);
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  /**
   * Ensures the text in the search bar is updated if there is an active search, when the component
   * is mounted
   */
  useEffect(() => {
    setSearchText(searchBarValue);
  }, [searchBarValue]);

  const handleSearchInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchText(event.target.value);
  };

  /**
   * Issues to query to the backend with the searchbar value as a parameter and
   * navigates to the search results page
   */
  const handleSearch = () => {
    setSearchBarValue(searchText);
    navigate("/searchresults");
    window.scrollTo({ top: 0 });
  };

  const handleClearSearch = () => {
    setSearchText("");
  };

  const handleSearchKeyDown = (event: { key: string }) => {
    if (event.key === "Enter") {
      handleSearch();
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
        value={searchText}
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
              {searchText && (
                <IconButton onClick={handleClearSearch}>
                  <ClearIcon />
                </IconButton>
              )}
            </InputAdornment>
          ),
        }}
      />
      <CustomButton
        label={searchText.length === 0 ? "Se alle" : "Søk"}
        sx={{
          px: "20px",
          ml: "10px",
        }}
        onClick={handleSearch}
      />
    </Box>
  );
};
