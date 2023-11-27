import { Box, Typography } from "@mui/material";
import QueryStatsRoundedIcon from "@mui/icons-material/QueryStatsRounded";

interface Props {
    numberOfMatches: number;
}

/**
 * A React functional component for displaying the number of matches when searching and filtering
 * fungi.
 *
 * @param numberOfMatches number
 * @returns A React functional component
 */
export const SearchMatchCountDisplay = ({ numberOfMatches }: Props) => {
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                pt: 7,
                pb: 1,
                flex: "1",
            }}
        >
            <QueryStatsRoundedIcon
                sx={{ mr: 0.75, mb: 0.2, color: "textSecondary", opacity: 0.8 }}
            />
            <Typography
                variant={"body2"}
                color={"textSecondary"}
                sx={{
                    textAlign: "left",
                }}
            >
                {numberOfMatches === 0
                    ? "Ingen sopper funnet"
                    : numberOfMatches === 1
                      ? "Søket fant 1 sopp"
                      : `Søket fant ${numberOfMatches} sopper`}
            </Typography>
        </Box>
    );
};
