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
          width: "100vw",
          minHeight: "100vh",
          display: "flex",
        }}
      >

          <FungiList />
      </Box>
    </>
  );
};
