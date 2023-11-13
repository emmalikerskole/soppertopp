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
            main: "#e25c28",
          },
          secondary: {
            main: "#3f3f37",
          },
          divider: "#3f3f37",
          text: {
            primary: "#3f3f37",
            secondary: "#878472",
          },
          background: {
            paper: "#edeae4",
            default: "#edeae4",
          },
        }
      : {
          // Palette values for dark mode
          primary: {
            main: "#e25c28",
          },
          secondary: {
            main: "#edeae4",
          },
          divider: "#edeae4",
          text: {
            primary: "#edeae4",
            secondary: "#D3C6C6",
          },
          background: {
            paper: "#171717",
            default: "#171717",
          },
        }),
  },
});
