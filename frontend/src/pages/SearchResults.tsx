import { Box } from "@mui/material";
import { FungiList } from "../components/fungiList/FungiList";
import { NavBar } from "../components/navbar/NavBar";
import { useEffect } from "react";
import { useRecoilValue } from "recoil";
import { scrollState } from "../states/scrollState";

/**
 * The page for displaying search results
 *
 * @returns a page for displaying search results
 */

export const SearchResults = () => {
    const scrollPosition = useRecoilValue(scrollState);

    /**
     * Ensures automatic scrolling back to the same area of the screen when a user returns to the
     * search results after viewing info about a fungus species.
     */
    useEffect(() => {
        window.scrollTo({ top: scrollPosition });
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
