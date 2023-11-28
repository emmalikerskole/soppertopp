import { IconButton, Tooltip, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import MoreVertRoundedIcon from "@mui/icons-material/MoreVertRounded";

import CloseIcon from "@mui/icons-material/Close";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { useThemeContext } from "../../hooks/useThemeContext";
import { ModeSettingsButtons } from "./ModeSettingsButtons";
import { SeachSettingsButtons } from "./SearchSettingsButtons";
import { BatchSlider } from "./BatchSlider";
import { useState } from "react";

/**
 * A React functional component for a settings drawer. Contains settings for color mode, search
 * mode, and load batch size.
 *
 * @returns A React functional component
 */
export const NavSettingsDrawer = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { isScreenMinimumSmall } = useScreenBreakPoints();
    const { theme } = useThemeContext();

    const toggleDrawer =
        (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
            if (
                event &&
                event.type === "keydown" &&
                ((event as React.KeyboardEvent).key === "Tab" ||
                    (event as React.KeyboardEvent).key === "Shift" ||
                    (event as React.KeyboardEvent).key === " ") // Prevent closing on spacebar
            ) {
                return;
            }

            if (
                event &&
                event.type === "keydown" &&
                (event as React.KeyboardEvent).key === "Escape"
            ) {
                setDrawerOpen(false);
                return;
            }

            setDrawerOpen(open);
        };

    return (
        <Box>
            <Tooltip arrow title="Instillinger">
                <IconButton
                    onClick={toggleDrawer(true)}
                    sx={{
                        height: "35px",
                        width: "35px",
                        mx: "10px",
                        color: theme.palette.primary.light,
                    }}
                >
                    <MoreVertRoundedIcon fontSize="medium" />
                </IconButton>
            </Tooltip>

            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={toggleDrawer(false)}
            >
                <Box
                    sx={{
                        width: isScreenMinimumSmall ? 220 : "100vw",
                        backgroundColor: theme.palette.background.paper,
                        height: "100%",
                    }}
                >
                    <List sx={{ display: "flex", justifyContent: "left" }}>
                        <Typography
                            variant="body1"
                            sx={{ ml: 2, textAlign: "left" }}
                        >
                            Innstillinger
                        </Typography>
                        <Tooltip arrow title="Lukk instillinger">
                            <IconButton
                                onClick={toggleDrawer(false)}
                                aria-label="Lukk instillinger"
                                sx={{
                                    height: "30px",
                                    width: "30px",
                                    mx: "5x",
                                    position: "absolute",
                                    right: 8,
                                    top: 5,
                                }}
                            >
                                <CloseIcon fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </List>
                    <Divider />
                    <List
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                        }}
                    >
                        <ModeSettingsButtons />
                        <SeachSettingsButtons />
                        <BatchSlider />
                    </List>
                    <Box
                        sx={{
                            backgroundColor: theme.palette.background.paper,
                            height: "420px",
                        }}
                    ></Box>
                </Box>
            </Drawer>
        </Box>
    );
};
