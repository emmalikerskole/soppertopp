import { Box } from "@mui/material";
import FungiList from "../components/FungiList";
import NavBar from "../components/NavBar";
import { useEffect } from "react";
import { useRecoilState } from "recoil";
import { scrollState } from "../states/scrollState";

/**
 * The page for displaying search results
 *
 * @returns a page for displaying search results
 */

export const SearchResults = () => {
  const [scrollPosition, setScrollPosition] = useRecoilState(scrollState);

  /**
   * Adds an event listener that updates the scroll position state whenever the user scrolls.
   */
  useEffect(() => {
    const handleScroll = () => {
      setScrollPosition(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setScrollPosition]);

  /**
   * Ensures automatic scrolling back to the same area of the screen when a user returns to the
   * search results after viewing info about a fungus species.
   */
  useEffect(() => {
    if (scrollPosition !== 0) {
      window.scrollTo({ top: scrollPosition });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
