import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  ButtonGroup,
  IconButton,
  InputAdornment,
  TextField,
  Tooltip,
  Typography,
  styled,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
  activeBatchSizeState,
  activeSearchState,
  selectedBatchSizeState,
  selectedSearchState,
  isSearchActivationAutoState,
} from "../states/searchState";
import {
  checkboxGenusState,
  checkboxRiskLevelState,
  activeGenusState,
  activeRiskLevelState,
  selectedGenusState,
  selectedRiskLevelState,
} from "../states/filterState";
import { selectedSortState, activeSortState } from "../states/sortState";
import { useNavigate } from "react-router-dom";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { useThemeContext } from "../hooks/useThemeContext";

const StyledTextField = styled(TextField)({
  "& label.Mui-focused": {
    color: "#e25c28",
  },
});

/**
 * A defined React functional component for the navsearchbar of the mushroom website
 *
 * Uses a Recoil state to save its value.
 *
 * @returns A styled React functional component for a searchbar and a button
 */ export const NavSearchBar = () => {
  const navigate = useNavigate();
  const { theme, mode } = useThemeContext();
  const isSearchActivationAuto = useRecoilState(isSearchActivationAutoState);

  const [selectedSearch, setSelectedSearch] =
    useRecoilState(selectedSearchState);
  const selectedGenus = useRecoilValue(selectedGenusState);
  const selectedRiskLevel = useRecoilValue(selectedRiskLevelState);
  const selectedSort = useRecoilValue(selectedSortState);
  const selectedBatchSize = useRecoilValue(selectedBatchSizeState);

  const setActiveGenus = useSetRecoilState(activeGenusState);
  const setActiveRiskLevel = useSetRecoilState(activeRiskLevelState);
  const setActiveSort = useSetRecoilState(activeSortState);
  const setActiveBatchSize = useSetRecoilState(activeBatchSizeState);

  const [checkboxGenus, setCheckboxGenus] = useRecoilState(checkboxGenusState);
  const [checkboxRiskLevel, setCheckboxRiskLevel] = useRecoilState(
    checkboxRiskLevelState,
  );
  const setActiveSearch = useSetRecoilState(activeSearchState);
  const setSelectedSort = useSetRecoilState(selectedSortState);

  const [isAllSearchParametersEmpty, setIsAllSearchParametersEmpty] =
    useState(true);

  useEffect(() => {
    setIsAllSearchParametersEmpty(
      Object.values(checkboxGenus).every((val) => !val) &&
        Object.values(checkboxRiskLevel).every((val) => !val) &&
        selectedSearch.length === 0,
    );
  }, [checkboxGenus, checkboxRiskLevel, selectedSearch]);

  function resetSearchParameters() {
    setSelectedSearch("");
    setCheckboxGenus({});
    setCheckboxRiskLevel({});
    setSelectedSort("");
  }

  function updateActiveSearchParameters() {
    setActiveSearch(selectedSearch);
    setActiveGenus(selectedGenus);
    setActiveRiskLevel(selectedRiskLevel);
    setActiveSort(selectedSort);
    setActiveBatchSize(selectedBatchSize);
  }

  const handleSearchInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSelectedSearch(event.target.value);
  };

  /**
   * Issues to query to the backend with the navsearchbar value as a parameter and
   * navigates to the search results page
   */
  const handleSearchClick = () => {
    updateActiveSearchParameters();
    navigate("/searchresults");
    window.scrollTo({ top: 0 });
  };

  const handleResetSearchClick = () => {
    setSelectedSearch("");
    if (isSearchActivationAuto) {
      setActiveSearch("");
    }
  };

  const handleSearchKeyDown = (event: { key: string }) => {
    if (event.key === "Enter") {
      handleSearchClick();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        height: "35px",
      }}
    >
      <StyledTextField
        type="text"
        placeholder="Søk etter sopp..."
        autoComplete="off"
        hiddenLabel
        variant="filled"
        fullWidth
        onChange={handleSearchInputChange}
        value={selectedSearch}
        onKeyDown={handleSearchKeyDown}
        InputProps={{
          sx: {
            fontSize: "14px",
            height: "35px",
            borderTopLeftRadius: 20,
            borderBottomLeftRadius: 20,
            borderTopRightRadius: 0,
            borderBottomRightRadius: 0,
            borderColor: theme.palette.mode === "dark" ? "gray" : "lightgray",
            borderStyle: "solid",
            borderWidth: "1px",
            "&:hover": {
              borderColor: theme.palette.primary.main,
            },
            "&.Mui-focused": {
              borderColor: theme.palette.primary.main,
            },
            "& input::placeholder": {
              color: theme.palette.text.primary,
              opacity: 0.75,
            },
          },
          disableUnderline: true,
          endAdornment: (
            <InputAdornment
              position="end"
              sx={{
                position: "absolute",
                right: "3px",
              }}
            >
              {selectedSearch && (
                <IconButton onClick={handleResetSearchClick}>
                  <ClearIcon fontSize="small" />
                </IconButton>
              )}
            </InputAdornment>
          ),
          startAdornment: (
            <InputAdornment
              position="start"
              sx={{
                position: "relative",
              }}
            >
              <SearchRoundedIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />
      <ButtonGroup
        variant="text"
        size="small"
        sx={{
          ".MuiButtonGroup-grouped:not(:last-of-type)": {
            borderColor:
              mode === "light"
                ? theme.palette.primary.dark
                : theme.palette.primary.light,
          },
        }}
      >
        <Tooltip arrow title="Reset alle søkeparametere">
          <Button
            onClick={resetSearchParameters}
            sx={{
              color: "white",
              boxShadow: "none",
              backgroundColor: theme.palette.primary.main,
              "&:hover": {
                backgroundColor: theme.palette.secondary.main,
                boxShadow: "none",
              },
              "&:active": {
                boxShadow: "none",
                backgroundColor: theme.palette.primary.main,
              },
              borderRadius: 0,
              "&:focus": {
                backgroundColor:
                  mode === "light"
                    ? theme.palette.primary.dark
                    : theme.palette.primary.light,
              },
            }}
          >
            <ReplayRoundedIcon fontSize="small" sx={{ color: "white" }} />
          </Button>
        </Tooltip>
        <Tooltip
          arrow
          title={
            isAllSearchParametersEmpty ? "Se alle soppene" : "Søk etter en sopp"
          }
        >
          <Button
            data-testid="searchConfirmButton"
            sx={{
              color: "white",
              boxShadow: "none",
              width: "55px",
              textTransform: "none",
              alignItems: "left",
              backgroundColor: theme.palette.primary.main,
              "&:hover": {
                backgroundColor: theme.palette.secondary.main,
                boxShadow: "none",
                color: "white",
              },
              "&:focus": {
                backgroundColor:
                  mode === "light"
                    ? theme.palette.primary.dark
                    : theme.palette.primary.light,
              },
              "&:active": {
                boxShadow: "none",
                backgroundColor: theme.palette.primary.main,
              },
              px: 0,
              borderTopRightRadius: "20px",
              borderBottomRightRadius: "20px",
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
            }}
            onClick={handleSearchClick}
          >
            <Typography variant="body2" sx={{ pr: 0.4 }}>
              {isAllSearchParametersEmpty ? "Alle" : "Søk"}
            </Typography>
          </Button>
        </Tooltip>
      </ButtonGroup>
    </Box>
  );
};
