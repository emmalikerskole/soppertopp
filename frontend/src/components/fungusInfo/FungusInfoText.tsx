import { Box, Typography } from "@mui/material";
import { useThemeContext } from "../../hooks/useThemeContext";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { GetFungusReturnData } from "../../api/fungusQueries";

interface Props {
    fungusData: GetFungusReturnData;
}

/**
 * A React functional component for displaying textual info of a fungus species
 *
 * @param fungusData, an object of type GetFungusReturnData, which contains necessary fetched data
 * @returns A React functional component
 */
export const FungusInfoText = ({ fungusData }: Props) => {
    const { mode } = useThemeContext();
    const { isScreenMinimumMedium } = useScreenBreakPoints();

    return (
        <Box>
            <Typography
                variant="h1"
                color={mode === "light" ? "primary" : "primary.light"}
                sx={{
                    pt: 1,
                    pb: 1,
                    fontSize: isScreenMinimumMedium
                        ? "3em"
                        : fungusData.getFungusBasedOnId.name.length > 14 // Ensures smaller font size if name is long enough to cover the screen
                          ? "2em"
                          : "2.5em",
                    fontWeight: "600",
                }}
            >
                {fungusData.getFungusBasedOnId.name}
            </Typography>
            <Typography
                sx={{ pb: 3 }}
                variant="subtitle1"
                color="textSecondary"
            >
                {fungusData.getFungusBasedOnId.latinName}
            </Typography>
            <Typography variant="body1" color="textPrimary" paragraph={true}>
                {fungusData.getFungusBasedOnId.description}
            </Typography>
            {fungusData.getFungusBasedOnId.characteristics.length > 0 && (
                <>
                    <Typography
                        variant="h2"
                        sx={{ mt: 3, py: 1, fontSize: 25 }}
                    >
                        Karakteristikker
                    </Typography>
                    <Typography
                        variant="body1"
                        color="textPrimary"
                        paragraph={true}
                    >
                        {fungusData.getFungusBasedOnId.characteristics}
                    </Typography>
                </>
            )}
            {fungusData.getFungusBasedOnId.habitatAndPrevalence.length > 0 && (
                <>
                    <Typography
                        variant="h2"
                        sx={{ mt: 3, py: 1, fontSize: 25 }}
                    >
                        Habitat/utbredelse
                    </Typography>
                    <Typography
                        variant="body1"
                        color="textPrimary"
                        paragraph={true}
                    >
                        {fungusData.getFungusBasedOnId.habitatAndPrevalence}
                    </Typography>
                </>
            )}
            {fungusData.getFungusBasedOnId.similarSpecies.length > 0 && (
                <>
                    <Typography
                        variant="h2"
                        sx={{ mt: 3, py: 1, fontSize: 25 }}
                    >
                        Lignende arter
                    </Typography>
                    <Typography
                        variant="body1"
                        color="textPrimary"
                        paragraph={true}
                    >
                        {fungusData.getFungusBasedOnId.similarSpecies}
                    </Typography>
                </>
            )}
        </Box>
    );
};
