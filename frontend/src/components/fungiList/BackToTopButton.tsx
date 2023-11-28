import { useEffect, useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import { useThemeContext } from "../../hooks/useThemeContext";

/**
 * A React functional component for a button that scrolls to the top of the active page when
 * pressed
 *
 * @returns A React functional component
 */
export const BackToTopButton = () => {
    const [isToTopButtonVisible, setIsToTopButtonVisible] = useState(false);
    const { theme } = useThemeContext();

    /**
     * Function for scrolling back to top of page
     */
    const goToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    /**
     * Shows button after a certain scroll Y position
     */
    useEffect(() => {
        const scrollPositionToShowButton = 1500;
        const handleScroll = () => {
            setIsToTopButtonVisible(
                window.scrollY > scrollPositionToShowButton
            );
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            {isToTopButtonVisible && (
                <Tooltip arrow title={"Gå til toppen av siden"}>
                    <IconButton
                        onClick={goToTop}
                        sx={{
                            backgroundColor: theme.palette.primary.main,
                            ":hover": {
                                backgroundColor: theme.palette.secondary.main,
                            },
                        }}
                    >
                        <ArrowUpwardRoundedIcon sx={{ color: "white" }} />
                    </IconButton>
                </Tooltip>
            )}
        </>
    );
};
