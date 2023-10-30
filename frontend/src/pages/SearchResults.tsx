import { Box } from "@mui/material";
import FungiList from "../components/FungiList";
import NavBar from "../components/NavBar";

/**
 * The page for displaying search results
 *
 * @returns a page for displaying search results
 */
export const SearchResults = () => {
  return (
    <>
      <NavBar />
      <Box
        sx={{
          minWidth: "100%",
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          mt: 5,
        }}
      >
        <Box
          sx={{
            marginTop: "75px",
            maxWidth: "1300px",
            minHeight: "100%",
            flex: "1",
          }}
        >
          <FungiList />
        </Box>
      </Box>
    </>
  );
};
