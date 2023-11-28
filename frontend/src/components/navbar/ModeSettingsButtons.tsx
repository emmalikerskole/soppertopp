import {
    Typography,
    ListItem,
    ToggleButtonGroup,
    ToggleButton,
} from "@mui/material";
import { useThemeContext } from "../../hooks/useThemeContext";
import { useToggleButtonStyle } from "../../hooks/useToggleButtonStyle";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

/**
 * A React functional component for buttons toggling between light and dark mode
 *
 * @returns A React functional component
 */
export const ModeSettingsButtons = () => {
    const { theme, mode, toggleColorMode } = useThemeContext();
    const commonToggleButtonStyle = useToggleButtonStyle();

    const handleColorMode = (
        _event: React.MouseEvent<HTMLElement>,
        newColorMode: string
    ) => {
        if (
            (mode === "light" && newColorMode === "dark") ||
            (mode === "dark" && newColorMode === "light")
        ) {
            toggleColorMode();
        }
    };

    return (
        <>
            <Typography
                variant="body2"
                sx={{ mt: 0.5, ml: 2, textAlign: "left" }}
            >
                Fargemodus
            </Typography>
            <ListItem
                key={"ColorTheme"}
                disablePadding
                sx={{ justifyContent: "center", mt: 0.5, mb: 2 }}
            >
                <ToggleButtonGroup
                    size="small"
                    exclusive
                    onChange={handleColorMode}
                    value={mode}
                    aria-label="Fargemodus"
                >
                    <ToggleButton
                        value="light"
                        sx={{
                            ...commonToggleButtonStyle,
                            borderRightColor: theme.palette.primary.main,
                        }}
                    >
                        <LightModeIcon fontSize="small" sx={{ mr: 0.5 }} />
                        <Typography
                            variant="body2"
                            textTransform={"none"}
                            sx={{ textAlign: "left", color: "inherit" }}
                        >
                            Lys
                        </Typography>
                    </ToggleButton>
                    <ToggleButton
                        value="dark"
                        sx={{
                            ...commonToggleButtonStyle,
                            borderLeftColor: theme.palette.primary.main,
                        }}
                    >
                        <DarkModeIcon fontSize="small" sx={{ mr: 0.5 }} />
                        <Typography
                            variant="body2"
                            textTransform={"none"}
                            sx={{ textAlign: "left" }}
                        >
                            Mørk
                        </Typography>
                    </ToggleButton>
                </ToggleButtonGroup>
            </ListItem>
        </>
    );
};
