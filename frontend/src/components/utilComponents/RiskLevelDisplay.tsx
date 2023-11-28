import { RiskLevelList } from "./RiskLevelList";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useThemeContext } from "../../hooks/useThemeContext.ts";

interface Props {
    fungusName: string;
    riskLevel: string;
    handleCloseRiskModal: () => void;
}

/**
 * A React functional component for displaying fungi risk level information.
 * Displays the risk level icon and a description of the risk level.
 *
 * @param fungusName The name of the fungus
 * @param riskLevel The risk level of the fungus
 * @param handleCloseRiskModal A callback function closing the modal
 *
 * @returns A React functional component
 */

export const RiskLevelDisplay = ({
    fungusName,
    riskLevel,
    handleCloseRiskModal,
}: Props) => {
    const { theme, mode } = useThemeContext();
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                maxWidth: 650,
                width: "80%",
                maxHeight: "80%",
                bgcolor: "background.paper",
                boxShadow: 24,
            }}
        >
            <Typography
                variant="h6"
                component="h2"
                color={mode === "light" ? "primary" : "primary.light"}
                sx={{ mt: 2, textAlign: "center" }}
            >
                IUCN Rødliste-kategorier
            </Typography>
            <Tooltip arrow title="Lukk risikonivå-info">
                <IconButton
                    aria-label="Lukk risikonivå-info"
                    onClick={handleCloseRiskModal}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </Tooltip>
            <Typography
                sx={{ m: 1, textAlign: "center", color: "textPrimary" }}
            >
                {fungusName} har blitt kategorisert under IUCN's risikonivå "
                {riskLevel ? riskLevel : "NE"}". Les beskrivelsene for hvert
                nivå nedenfor, eller utforsk{" "}
                <a
                    style={{
                        color:
                            mode === "light"
                                ? theme.palette.primary.main
                                : theme.palette.primary.light,
                        cursor: "pointer",
                        textDecoration: "underline",
                    }}
                    href="https://www.iucnredlist.org/"
                >
                    IUCN's rødeliste
                </a>{" "}
                sin nettside.
            </Typography>
            <RiskLevelList />
        </Box>
    );
};
