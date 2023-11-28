import { InputAdornment, IconButton } from "@mui/material";
import { ClearIcon } from "@mui/x-date-pickers";
import {
    activeSearchState,
    isSearchActivationAutoState,
    selectedSearchState,
} from "../../states/searchState";
import { useRecoilState, useSetRecoilState } from "recoil";

/**
 * A React functional component for a button to clear the input of the navsearchbar
 *
 * @returns A React functional component
 */
export const ClearSearchbarButton = () => {
    const [selectedSearch, setSelectedSearch] =
        useRecoilState(selectedSearchState);
    const isSearchActivationAuto = useRecoilState(isSearchActivationAutoState);
    const setActiveSearch = useSetRecoilState(activeSearchState);

    const handleResetSearchClick = () => {
        setSelectedSearch("");
        if (isSearchActivationAuto) {
            setActiveSearch("");
        }
    };

    return (
        <InputAdornment
            position="end"
            sx={{
                position: "absolute",
                right: "3px",
            }}
        >
            {selectedSearch && (
                <IconButton
                    aria-label="Tøm søkefelt"
                    onClick={handleResetSearchClick}
                >
                    <ClearIcon fontSize="small" />
                </IconButton>
            )}
        </InputAdornment>
    );
};
