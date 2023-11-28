import { Box } from "@mui/material";
import { BackToTopButton } from "./BackToTopButton";
import { SearchAdvancedToggleButton } from "./SearchAdvancedToggleButton";

/**
 * A React functional component for fixed footer buttons for the search result page.
 * Contains a toggle button for the advanced search options, and a button that scrolls back to the
 * top.
 *
 * @returns A React functional component
 */
export const FungiListFooterButtons = () => {
    return (
        <Box
            sx={{
                display: "flex",
                position: "fixed",
                bottom: 30,
                left: "50vw",
                transform: "translateX(-50%)",
                zIndex: 20,
                gap: "15px",
            }}
        >
            <SearchAdvancedToggleButton />
            <BackToTopButton />
        </Box>
    );
};
