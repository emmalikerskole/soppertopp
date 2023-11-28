import { Button, Tooltip } from "@mui/material";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import { useThemeContext } from "../../hooks/useThemeContext";
import { useResetSearchParams } from "../../hooks/useResetSearchParams";

/**
 * A React functional component for a button that resets an active search when pressed.
 *
 * @returns A React functional component
 */
export const ResetSearchButton = () => {
    const { theme, mode } = useThemeContext();
    const resetSearchParameters = useResetSearchParams();

    return (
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
    );
};
