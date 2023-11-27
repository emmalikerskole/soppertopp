import { useThemeContext } from "./useThemeContext";

/**
 * A custom hook for getting styles for toggle buttons
 *
 * @returns A MUI style object
 */
export const useToggleButtonStyle = () => {
    const { theme, mode } = useThemeContext();

    return {
        "&.Mui-selected": {
            backgroundColor:
                mode === "light"
                    ? "rgba(226,92,40,0.2)"
                    : "rgba(226,92,40,0.07)",
            border: `1px solid ${theme.palette.primary.main}`,
        },
        "&.Mui-hovered": {
            backgroundColor:
                mode === "light"
                    ? "rgba(226,92,40,0.3)"
                    : "rgba(226,92,40,0.14)",
            border: `1px solid ${theme.palette.primary.main}`,
            color: theme.palette.primary.main,
        },
    };
};
