import React from "react";
import { Box, IconButton, InputAdornment, TextField } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { CustomButton } from "../utilComponents/CustomButton";
import { useRecoilState, useSetRecoilState } from "recoil";
import {
    activeSearchState,
    selectedSearchState,
    isSearchActivationAutoState,
} from "../../states/searchState";
import { useNavigate } from "react-router-dom";
import { useResetSearchParams } from "../../hooks/useResetSearchParams";

/**
 * A React functional component for a standard searchbar
 *
 * @returns A styled React functional component for a searchbar and a button
 */
export const SearchBar = () => {
    const navigate = useNavigate();
    const setActiveSearch = useSetRecoilState(activeSearchState);
    const [selectedSearch, setSelectedSearch] =
        useRecoilState(selectedSearchState);

    const isSearchActivationAuto = useRecoilState(isSearchActivationAutoState);
    const resetSearchParameters = useResetSearchParams();

    const handleSearchInputChange = (
        event: React.ChangeEvent<HTMLInputElement>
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
            resetSearchParameters();
        }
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
            }}
        >
            <TextField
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
                                <IconButton
                                    onClick={handleResetSearchClick}
                                    aria-label="Tøm søkefelt"
                                >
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
