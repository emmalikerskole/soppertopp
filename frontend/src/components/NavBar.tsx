import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { SearchBar } from "./SearchBar";
import { Link } from "react-router-dom";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import logo from "/logo.svg";
import { useThemeContext } from "../hooks/useThemeContext";

/**
 * A navigation bar
 *
 * @returns a navigation bar including a logo and a searchbox
 */
const NavBar = () => {
  const { isScreenMinimumSmall } = useScreenBreakPoints();
  const { theme } = useThemeContext();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{ backgroundColor: theme.palette.background.paper }}
      >
        <Toolbar
          sx={{
            paddingRight: "16px",
            paddingY: "10px",
            justifyContent: "space-between",
          }}
        >
          <Link to="/" style={{ display: "flex", alignItems: "center" }}>
            <img
              src={logo}
              alt="Logo"
              style={{ width: "70px", marginRight: "10px" }}
            />
            {isScreenMinimumSmall && (
              <Typography
                variant="h5"
                color="primary"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  flexGrow: 1,
                  textDecoration: "none",
                  fontWeight: 1000,
                }}
              >
                SoppErTopp
              </Typography>
            )}
          </Link>
          <SearchBar />
        </Toolbar>
      </AppBar>
    </Box>
  );
};
export default NavBar;
