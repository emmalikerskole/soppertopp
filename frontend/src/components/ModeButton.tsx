import { IconButton, Tooltip } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeContext } from "../hooks/useThemeContext";

export const ModeButton = () => {
  const { mode, toggleColorMode } = useThemeContext();

  return (
    <Tooltip
      title={mode === "light" ? "Skru på mørk modus" : "Skru på lys modus"}
    >
      <IconButton onClick={toggleColorMode}>
        {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
};
