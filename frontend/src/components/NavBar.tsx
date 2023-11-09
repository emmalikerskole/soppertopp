import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { SearchBar } from "./SearchBar";
import { Link } from "react-router-dom";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { flame } from "../utils/colorPalette";
import logo from "/logo.svg";

/**
 * A navigation bar
 *
 * @returns a navigation bar including a logo and a searchbox
 */
const NavBar = () => {
  const { isScreenMinimumSmall } = useScreenBreakPoints();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" elevation={0} sx={{ backgroundColor: "#FFFF" }}>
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
          <SearchBar />
        </Toolbar>
      </AppBar>
    </Box>
  );
};
export default NavBar;
