import { Button, Typography, Tooltip } from "@mui/material";
import { useThemeContext } from "../../hooks/useThemeContext";
import { useEffect, useState } from "react";
import { useRecoilValue } from "recoil";
import {
    checkboxGenusState,
    checkboxRiskLevelState,
} from "../../states/filterState";
import { selectedSearchState } from "../../states/searchState";

interface Props {
    handleSearchClick: () => void;
}

/**
 * A React functional component for a button that confirms a search for a fungus species
 *
 * @param handleResetSearchClick () => void - A callback function for handling the button click
 * @returns A React functional component
 */
export const ConfirmSearchButton = ({ handleSearchClick }: Props) => {
    const selectedSearch = useRecoilValue(selectedSearchState);
    const checkboxGenus = useRecoilValue(checkboxGenusState);
    const checkboxRiskLevel = useRecoilValue(checkboxRiskLevelState);
    const [isAllSearchParametersEmpty, setIsAllSearchParametersEmpty] =
        useState(true);
    const { theme, mode } = useThemeContext();

    // Checks whether all search params are empty and sets a state accordingly
    useEffect(() => {
        setIsAllSearchParametersEmpty(
            Object.values(checkboxGenus).every((val) => !val) &&
                Object.values(checkboxRiskLevel).every((val) => !val) &&
                selectedSearch.length === 0
        );
    }, [checkboxGenus, checkboxRiskLevel, selectedSearch]);

    return (
        <Tooltip
            arrow
            title={
                isAllSearchParametersEmpty
                    ? "Se alle soppene"
                    : "Søk etter en sopp"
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
    );
};
