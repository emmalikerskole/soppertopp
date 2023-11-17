import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { NavSearchBar } from "./NavSearchBar";
import { Link } from "react-router-dom";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { flame } from "../utils/colorPalette";
import logo from "/logo.svg";
import NavSettingsDrawer from "./NavSettingsDrawer";

/**
 * A navigation bar
 *
 * @returns a navigation bar including a logo and a searchbox
 */
const NavBar = () => {
  const { isScreenMinimumSmall } = useScreenBreakPoints();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" elevation={0}  
        sx={{ 
          backgroundColor: "#FFFF", 
          height: 60,
          justifyContent: "center", 
          alignItems: "center",
          flexDirection: "row",
          flexWrap: "nowrap"
        }}>
          <Link to="/" style={{ display: "flex", position: "fixed", left: 6, zIndex: 100 }}>
            <img
              src={logo}
              alt="Logo"
              style={{ width: "42px", marginRight: "5px" }}
            />
            {isScreenMinimumSmall && (
              <Typography
                variant="h6"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexGrow: 1,
                  textDecoration: "none",
                  fontWeight: 1000,
                  color: flame,
                  "&:hover": {
                    color: flame,
                  },
                }}
              >
                SoppErTopp
              </Typography>
            )}
          </Link>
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
        <Box sx={{ display: "flex", position: "fixed", right: 0, left: 0, justifyContent:"center", mx: 7,}}>
          <NavSearchBar />
        </Box>
        </Toolbar>
        <Box sx={{ display: "flex", position: "fixed", right: 0 }}>
          <NavSettingsDrawer />
        </Box>
      </AppBar>
    </Box>
  );
};
export default NavBar;
