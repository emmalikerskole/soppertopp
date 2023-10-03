import { AppBar, Toolbar, Typography, Box, useTheme, useMediaQuery } from "@mui/material"
import { SearchBar } from "./SearchBar";
import { Link } from "react-router-dom"; 


/**
 * A navigation bar
 * 
 * @returns a navigation bar including a logo and a searchbox
 */
const NavBar = () => {
  const theme = useTheme();
  const isSmScreen = useMediaQuery(theme.breakpoints.down('sm'));
  
  return(
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ backgroundColor: '#4444' }}>
        <Toolbar sx={{ paddingRight: "16px", paddingY: "10px" }}>
          <Link to="/">
            <img src="/logo.svg" alt="Logo" style={{ width: '70px', marginRight: '10px' }} />
          </Link>
          {!isSmScreen && (
            <Typography
              variant="h5"
              component={Link}
              to="/"
              fontFamily={"Times New Roman, serif"}
              sx={{
                display: 'flex',
                alignItems: 'center',
                flexGrow: 1,
                textDecoration: 'none',
                color: 'inherit',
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