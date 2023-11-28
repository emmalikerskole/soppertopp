import { useState } from "react";
import { IconButton, Tooltip, Modal } from "@mui/material";
import { RiskLevelDisplay } from "./RiskLevelDisplay";
import { FungusFromListData } from "../../api/fungusQueries";
import cr from "/icons/risk_CR_base.png";
import dd from "/icons/risk_DD_base.png";
import en from "/icons/risk_EN_base.png";
import ew from "/icons/risk_EW_base.png";
import ex from "/icons/risk_EX_base.png";
import lc from "/icons/risk_LC_base.png";
import ne from "/icons/risk_NE_base.png";
import nt from "/icons/risk_NT_base.png";
import vu from "/icons/risk_VU_base.png";

// Function to get the risk image based on risk level
const getRiskImage = (riskLevel: string) => {
    switch (riskLevel) {
        case "EX":
            return ex;
        case "EW":
            return ew;
        case "CR":
            return cr;
        case "EN":
            return en;
        case "VU":
            return vu;
        case "NT":
            return nt;
        case "LC":
            return lc;
        case "DD":
            return dd;
        case "NE":
            return ne;
        default:
            return ne;
    }
};

interface RiskLevelButtonProps {
    fungus: FungusFromListData;
    buttonStyle?: React.CSSProperties; // prop for button style
    size: number;
}

/**
 * A React functional component for displaying a risk level button.
 * @fungus The fungus to display the risk level button for
 * @buttonStyle The style of the button
 * @size The size of the button
 * @returns A React functional component
 */
export const RiskLevelButton = ({
    fungus,
    buttonStyle = {},
    size,
}: RiskLevelButtonProps) => {
    const [open, setOpen] = useState(false);
    const handleOpenRiskModal = () => setOpen(true);
    const handleCloseRiskModal = () => setOpen(false);

    return (
        <>
            <Tooltip
                arrow
                title={
                    "Risikonivå: " + fungus.riskLevel + " (Klikk for mer info)"
                }
            >
                <IconButton
                    onClick={handleOpenRiskModal}
                    aria-label={
                        "Risikonivå for " +
                        fungus.name +
                        ": " +
                        fungus.riskLevel
                    }
                    sx={{
                        outline: "none",
                        ...buttonStyle,
                    }}
                >
                    <img
                        src={getRiskImage(fungus.riskLevel)}
                        height={size}
                        width={size}
                        alt={
                            "Ikon for " +
                            fungus.name +
                            "'s risikonivå: " +
                            fungus.riskLevel
                        }
                    />
                </IconButton>
            </Tooltip>
            <Modal open={open} onClose={handleCloseRiskModal}>
                <div>
                    <RiskLevelDisplay
                        fungusName={fungus.name}
                        riskLevel={fungus.riskLevel}
                        handleCloseRiskModal={handleCloseRiskModal}
                    />
                </div>
            </Modal>
        </>
    );
};
export default RiskLevelButton;
