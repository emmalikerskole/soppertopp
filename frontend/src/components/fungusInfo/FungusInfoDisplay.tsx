import { Box, Container, Grid, IconButton, Tooltip } from "@mui/material";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints.ts";
import { useEffect } from "react";
import { ObservationList } from "../observations/ObservationList.tsx";
import ClearIcon from "@mui/icons-material/Clear";
import { useQuery } from "@apollo/client";
import { GET_FUNGUS, GetFungusReturnData } from "../../api/fungusQueries.ts";

interface Props {
    fungusId: number;
}
import { useThemeContext } from "../../hooks/useThemeContext.ts";
import { FungusInfoImage } from "./FungusInfoImage.tsx";
import { FungusInfoTaxonomy } from "./FungusInfoTaxonomy.tsx";
import { FungusInfoRiskLevel } from "./FungusInfoRiskLevel.tsx";
import { FungusInfoText } from "./FungusInfoText.tsx";

/**
 * A React functional component for displaying details of each fungus. Displays norwegian name, latin name,
 * taxonomi, descriptions, risk level, and observations.
 *
 * @returns A React functional component displaying details of any fungus
 */
export const FungusInfoDisplay = ({ fungusId }: Props) => {
    const { isScreenMinimumMedium } = useScreenBreakPoints();
    const navigate = useNavigate();
    const { loading, error, data } = useQuery(GET_FUNGUS, {
        variables: {
            id: fungusId,
        },
    });
    const fungus: GetFungusReturnData = data;
    const { theme } = useThemeContext();

    useEffect(() => window.scrollTo({ top: 0 }), []); // Scrolls to the top on load

    return (
        <Container
            sx={{
                backgroundColor: theme.palette.background.paper,
                pt: 3,
                pb: 4,
                width: "100vw",
                mt: isScreenMinimumMedium ? 14 : 11,
            }}
        >
            <Tooltip arrow title="Lukk fungus-info">
                <IconButton
                    sx={{ float: "right" }}
                    onClick={() => navigate("/searchresults")}
                    aria-label="Lukk soppinfo"
                >
                    <ClearIcon />
                </IconButton>
            </Tooltip>
            {loading && <Typography variant="h2">Laster...</Typography>}
            {error && (
                <Typography variant="h2">Feil ved lasting av sopp</Typography>
            )}
            {!loading && !error && fungus && fungus.getFungusBasedOnId && (
                <Grid container>
                    <Grid
                        item
                        md={7}
                        sm={12}
                        xs={12}
                        sx={{ textAlign: "left", p: 2 }}
                    >
                        <FungusInfoTaxonomy fungusData={fungus} />
                    </Grid>
                    <Grid item md={5} sm={12} xs={12} order={{ md: 3 }}>
                        <Box
                            sx={{
                                py: 4,
                            }}
                        >
                            <FungusInfoImage
                                fungusName={fungus.getFungusBasedOnId.name}
                                fungusId={fungusId}
                            />
                            {isScreenMinimumMedium && (
                                <Box sx={{ px: 2 }}>
                                    <ObservationList
                                        fungusId={fungusId}
                                        fungusName={
                                            fungus.getFungusBasedOnId.name
                                        }
                                    />
                                </Box>
                            )}
                        </Box>
                    </Grid>
                    <Grid
                        item
                        md={7}
                        sm={12}
                        xs={12}
                        sx={{ textAlign: "left", p: 2 }}
                    >
                        <FungusInfoText fungusData={fungus} />
                        <FungusInfoRiskLevel fungusData={fungus} />
                    </Grid>
                </Grid>
            )}
            {!isScreenMinimumMedium &&
                !loading &&
                !error &&
                fungus &&
                fungus.getFungusBasedOnId && (
                    <ObservationList
                        fungusId={fungusId}
                        fungusName={fungus.getFungusBasedOnId.name}
                    />
                )}
        </Container>
    );
};
