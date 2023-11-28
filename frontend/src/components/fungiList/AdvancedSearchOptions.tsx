import { Box } from "@mui/material";
import { FilterButton } from "./FilterButton";
import { SortButton } from "./SortButton";

/**
 * A React functional component for filtering and sorting options when searching for fungi
 *
 * @returns A React functional component
 */
export const AdvancedSearchOptions = () => {
    return (
        <Box
            sx={{
                display: "flex",
                position: "fixed",
                gap: "1px",
                justifyContent: "center",
                width: "100vw",
                left: 0,
                zIndex: 1,
            }}
        >
            <FilterButton variant={"genus"} />
            <FilterButton variant={"riskLevel"} />
            <SortButton />
        </Box>
    );
};
