import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import { SearchBar } from "./SearchBar";
import { Link } from "react-router-dom";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { flame } from "../utils/colorPalette";
import { blackOlive } from "../utils/colorPalette";

/**
 * A navigation bar
 *
 * @returns a navigation bar including a logo and a searchbox
 */
const NavBar = () => {
  const { isScreenMinimumSmall } = useScreenBreakPoints();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ backgroundColor: "#FFFF" }}>
        <Toolbar sx={{ paddingRight: "16px", paddingY: "10px" }}>
          <Link to="/">
            <img
              src="/logo.svg"
              alt="Logo"
              style={{ width: "70px", marginRight: "10px" }}
            />
          </Link>
          {isScreenMinimumSmall && (
            <Typography
              variant="h5"
              component={Link}
              to="/"
              fontFamily={"Times New Roman, serif"}
              sx={{
                display: "flex",
                alignItems: "center",
                flexGrow: 1,
                textDecoration: "none",
                color: flame,
                "&:hover": {
                  color: flame,
                },
              }}
            >
              SoppErTopp
            </Typography>
          )}
          <SearchBar />
        </Toolbar>
      </AppBar>
    </Box>
  );
};
export default NavBar;
