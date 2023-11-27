import { Typography, Modal, Box } from "@mui/material";
import RiskLevelButton from "../utilComponents/RiskLevelButton";
import { RiskLevelDisplay } from "../utilComponents/RiskLevelDisplay";
import { GetFungusReturnData } from "../../api/fungusQueries";
import { useEffect, useState } from "react";
import { RiskLevel, riskLevels } from "../../utils/riskLevels";
import { useThemeContext } from "../../hooks/useThemeContext";

interface Props {
    fungusData: GetFungusReturnData;
}

/**
 * A React functional component for displaying risk level info for a particular fungus
 *
 * @param fungusData, an object of type GetFungusReturnData, which contains necessary fetched data
 * @returns A React functional component
 */
export const FungusInfoRiskLevel = ({ fungusData }: Props) => {
    const [open, setOpen] = useState(false);
    const handleOpenRiskModal = () => setOpen(true);
    const handleCloseRiskModal = () => setOpen(false);
    const [riskLevelData, setRiskLevelData] = useState({
        code: "NE",
        fullFormNorwegian: "",
        fullFormEnglish: "",
        description: "",
    });
    const { theme } = useThemeContext();

    // Sets the risk level data state to fetched value, or a default value
    useEffect(() => {
        const riskLevel = fungusData.getFungusBasedOnId?.riskLevel || "NE";
        const fungusRiskLevelData: RiskLevel =
            riskLevels.find((rl) => rl.code === riskLevel) || riskLevels[8];
        setRiskLevelData(fungusRiskLevelData);
    }, [fungusData.getFungusBasedOnId?.riskLevel]);

    return (
        <>
            {riskLevelData.code.length > 0 && (
                <>
                    <Typography
                        variant="h2"
                        fontSize={25}
                        sx={{
                            mt: 3,
                            py: 1,
                            display: "flex",
                            justifyContent: "left",
                            alignItems: "center",
                            position: "relative",
                            paddingRight: "50px",
                            pl: "45px",
                        }}
                    >
                        <RiskLevelButton
                            fungus={fungusData.getFungusBasedOnId}
                            size={40}
                            buttonStyle={{ position: "absolute", left: -10 }}
                        />
                        {` ${riskLevelData.fullFormNorwegian}`}
                    </Typography>
                    <Typography
                        variant="body1"
                        color="textPrimary"
                        paragraph={true}
                        sx={{ mt: 1 }}
                    >
                        Etter kriterier fra IUCN's rødeliste har{" "}
                        {fungusData.getFungusBasedOnId.name} blitt kategorisert
                        under risikovurdering "{riskLevelData.fullFormNorwegian}
                        " ({riskLevelData.code}, {riskLevelData.fullFormEnglish}
                        ): "{riskLevelData.description}"
                    </Typography>
                    <Typography
                        variant="body1"
                        color="textPrimary"
                        paragraph={true}
                    >
                        <span
                            style={{
                                color: theme.palette.primary.main,
                                cursor: "pointer",
                                textDecoration: "underline",
                            }}
                            onClick={handleOpenRiskModal}
                        >
                            Klikk her
                        </span>{" "}
                        for å se en oversikt over alle typer risikovurderinger.
                    </Typography>
                    <Modal open={open} onClose={handleCloseRiskModal}>
                        <Box>
                            <RiskLevelDisplay
                                fungusName={fungusData.getFungusBasedOnId.name}
                                riskLevel={riskLevelData.code}
                                handleCloseRiskModal={handleCloseRiskModal}
                            />
                        </Box>
                    </Modal>
                </>
            )}
        </>
    );
};
