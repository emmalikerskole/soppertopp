import { PaletteMode, createTheme } from "@mui/material";
import { useMemo, useState } from "react";
import { getDesignTokens } from "../utils/designTokens";

/**
 * A custom hook for managing a state of the mode (light or dark), and what theme to use based on
 * the acrive mode.
 *
 * @returns The active theme based on the mode, the mode, and a callback function toggling the mode
 */
export const useColorTheme = () => {
    const [mode, setMode] = useState<PaletteMode>("light");

    const toggleColorMode = () => {
        setMode((prevMode: string) => (prevMode == "light" ? "dark" : "light"));
    };

    const customTheme = useMemo(
        () => createTheme(getDesignTokens(mode)),
        [mode]
    );

    return {
        theme: customTheme,
        mode,
        toggleColorMode,
    };
};
