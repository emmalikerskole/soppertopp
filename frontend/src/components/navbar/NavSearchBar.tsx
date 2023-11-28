import React from "react";
import { Box, ButtonGroup, InputAdornment, TextField } from "@mui/material";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import {
    activeBatchSizeState,
    activeSearchState,
    selectedBatchSizeState,
    selectedSearchState,
} from "../../states/searchState";
import {
    activeGenusState,
    activeRiskLevelState,
    selectedGenusState,
    selectedRiskLevelState,
} from "../../states/filterState";
import { selectedSortState, activeSortState } from "../../states/sortState";
import { useNavigate } from "react-router-dom";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { useThemeContext } from "../../hooks/useThemeContext";
import { ResetSearchButton } from "./ResetSearchButton";
import { ConfirmSearchButton } from "./ConfirmSearchButton";
import { ClearSearchbarButton } from "./ClearSearchbarButton";

/**
 * A  React functional component for a searchbar in the navbar
 *
 * @returns A styled React functional component for a searchbar and a button
 */
export const NavSearchBar = () => {
    const navigate = useNavigate();
    const { theme, mode } = useThemeContext();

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

    const setActiveSearch = useSetRecoilState(activeSearchState);

    const handleSearchInputChange = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setSelectedSearch(event.target.value);
    };

    /**
     * Issues to query to the backend with the navsearchbar value as a parameter and
     * navigates to the search results page
     */
    const handleSearchClick = () => {
        setActiveSearch(selectedSearch);
        setActiveGenus(selectedGenus);
        setActiveRiskLevel(selectedRiskLevel);
        setActiveSort(selectedSort);
        setActiveBatchSize(selectedBatchSize);
        navigate("/searchresults");
        window.scrollTo({ top: 0 });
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
            <TextField
                id="navSearchField"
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
                        borderColor:
                            theme.palette.mode === "dark"
                                ? "gray"
                                : "lightgray",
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
                    inputProps: {
                        "aria-label": "Søk etter sopp",
                    },
                    disableUnderline: true,
                    endAdornment: <ClearSearchbarButton />,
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
                <ResetSearchButton />
                <ConfirmSearchButton handleSearchClick={handleSearchClick} />
            </ButtonGroup>
        </Box>
    );
};
