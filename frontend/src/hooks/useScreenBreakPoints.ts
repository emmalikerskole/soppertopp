import useMediaQuery from "@mui/material/useMediaQuery";

/**
 * A React custom hook for declaring functions that check the screen width at fixed breakpoints
 *
 * @returns Six functions checking whether the screen size has a certain minimal width
 */
export const useScreenBreakPoints = () => {
    const isScreenMinimumSmall = useMediaQuery("(min-width:600px)");
    const isScreenMinimumMedium = useMediaQuery("(min-width:900px)");
    const isScreenMinimumLarge = useMediaQuery("(min-width:1200px)");
    const isScreenMinimumXL = useMediaQuery("(min-width:1536px)");

    return {
        isScreenMinimumSmall: isScreenMinimumSmall,
        isScreenMinimumMedium: isScreenMinimumMedium,
        isScreenMinimumLarge: isScreenMinimumLarge,
        isScreenMinimumXL: isScreenMinimumXL,
    };
};
