import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import RiskLevelList from "./RiskLevelList";
import { IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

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
        color="primary"
        sx={{ mt: 2, textAlign: "center" }}
      >
        IUCN Rødliste-kategorier
      </Typography>
      <IconButton
        aria-label="close"
        onClick={handleCloseRiskModal}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
        }}
      >
        <CloseIcon />
      </IconButton>
      <Typography sx={{ m: 1, textAlign: "center", color: "textPrimary" }}>
        {fungusName} har blitt kategorisert under risikonivå {riskLevel} av
        IUCN. Les mer om hver kategori under.
      </Typography>
      <RiskLevelList />
    </Box>
  );
};

export default RiskLevelDisplay;
