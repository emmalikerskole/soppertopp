import { PaletteMode } from "@mui/material";

/**
 * Function for returning a custom MUI color palette for both light and dark mode.
 *
 * @param mode String denoting the active mode, either "light" or "dark"
 * @returns An object conatining the custom MUI color palette
 */
export const getDesignTokens = (mode: PaletteMode) => ({
    palette: {
        mode,
        ...(mode === "light"
            ? {
                  // Palette values for light mode
                  primary: {
                      main: "#C74512", //orange
                      light: "#e25c28", //lighter orange
                  },
                  secondary: {
                      main: "#3f3f37", //dark grey
                  },
                  divider: "#3f3f37", //dark grey
                  text: {
                      primary: "#3f3f37", //dark grey
                      secondary: "#636258", //lighter grey
                  },
                  background: {
                      paper: "#fff",
                      default: "#edeae4", //light beige
                  },
                  error: {
                      main: "#E70000", //red
                  },
              }
            : {
                  // Palette values for dark mode
                  primary: {
                      main: "#C74512", //orange
                      light: "#e25c28", //lighter orange
                  },
                  secondary: {
                      main: "#3f3f37", //dark grey
                  },
                  divider: "#D3C6C6", //silver
                  text: {
                      primary: "#edeae4", //light beige
                      secondary: "#D3C6C6", //silver
                  },
                  background: {
                      paper: "#1E1E1E", //lighter almost black
                      default: "#171717", //almost black
                  },
                  error: {
                      main: "#F44336", //red
                  },
              }),
    },
});
