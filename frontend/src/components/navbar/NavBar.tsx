import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { NavSearchBar } from "./NavSearchBar";
import { useNavigate } from "react-router-dom";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import logo from "/logo.svg";
import { NavSettingsDrawer } from "./NavSettingsDrawer";
import { useThemeContext } from "../../hooks/useThemeContext";

/**
 * A React functional component for a navigation bar, containing a logo, a searchbar, and
 * settings menu.
 *
 * @returns A React functional component
 */
export const NavBar = () => {
    const { isScreenMinimumMedium } = useScreenBreakPoints();
    const { theme } = useThemeContext();
    const navigate = useNavigate();

    const navigateToLanding = () => {
        navigate("/");
    };

    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    height: isScreenMinimumMedium ? 80 : 60,
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "row",
                    flexWrap: "nowrap",
                }}
            >
                <Box
                    style={{
                        display: "flex",
                        position: "fixed",
                        left: -2,
                        zIndex: 100,
                    }}
                >
                    <Button
                        onClick={navigateToLanding}
                        sx={{
                            "&:hover": {
                                backgroundColor: "transparent",
                            },
                        }}
                    >
                        <img
                            src={logo}
                            alt="SoppErTopp's logo ikon"
                            style={{
                                width: isScreenMinimumMedium ? "60px" : "42px",
                                marginRight: "5px",
                            }}
                        />

                        {isScreenMinimumMedium && (
                            <Typography
                                variant={"h5"}
                                color={theme.palette.primary.light}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    flexGrow: 1,
                                    textDecoration: "none",
                                    fontWeight: 1000,
                                    textTransform: "none",
                                }}
                            >
                                SoppErTopp
                            </Typography>
                        )}
                    </Button>
                </Box>
                <Toolbar
                    sx={{
                        display: "flex",
                        position: "fixed",
                        justifyContent: "center",
                        mx: 5,
                        width: "100vw",
                        left: 0,
                        right: 0,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            position: "fixed",
                            right: 0,
                            left: 0,
                            justifyContent: "center",
                            mx: 7,
                        }}
                    >
                        <NavSearchBar />
                    </Box>
                </Toolbar>
                <Box sx={{ display: "flex", position: "fixed", right: 1 }}>
                    <NavSettingsDrawer />
                </Box>
            </AppBar>
        </Box>
    );
};
