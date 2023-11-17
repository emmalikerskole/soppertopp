import { useContext } from "react";
import { ThemeContext } from "../components/ThemeContextProvider";

/**
 * A custom hook for returning the active theme, mode and a callback function for setting the mode,
 * based on the active contexts.
 *
 * @returnsTthe active theme, mode and a callback function for setting the mode
 */
export const useThemeContext = () => {
  return useContext(ThemeContext);
};
