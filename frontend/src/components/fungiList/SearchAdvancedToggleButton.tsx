import { IconButton, Tooltip } from "@mui/material";
import PlaylistRemoveIcon from "@mui/icons-material/PlaylistRemove";
import TuneRoundedIcon from "@mui/icons-material/TuneRounded";
import { useRecoilState } from "recoil";
import { isAdvancedSearchVisibleState } from "../../states/searchState";
import { useThemeContext } from "../../hooks/useThemeContext";

export const SearchAdvancedToggleButton = () => {
    const [isAdvancedSearchVisible, setisAdvancedSearchVisible] =
        useRecoilState(isAdvancedSearchVisibleState);
    const { theme } = useThemeContext();

    const toggleSettings = () => {
        if (isAdvancedSearchVisible) {
            window.scrollBy(0, -40);
        } else if (window.scrollY > 20) {
            window.scrollBy(0, 40);
        }
        setisAdvancedSearchVisible(!isAdvancedSearchVisible);
    };

    return (
        <Tooltip
            arrow
            title={
                isAdvancedSearchVisible
                    ? "Skjul filter og sortering"
                    : "Vis filter og sortering"
            }
        >
            <IconButton
                onClick={toggleSettings}
                sx={{
                    backgroundColor: theme.palette.primary.main,
                    ":hover": {
                        backgroundColor: theme.palette.secondary.main,
                    },
                }}
            >
                {isAdvancedSearchVisible ? (
                    <PlaylistRemoveIcon sx={{ color: "white" }} />
                ) : (
                    <TuneRoundedIcon sx={{ color: "white" }} />
                )}
            </IconButton>
        </Tooltip>
    );
};
