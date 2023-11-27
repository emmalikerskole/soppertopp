import { useState, useEffect } from "react";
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

// Function to get a tooltip based on the fungus' risk level
const getRiskLevelTooltip = (riskLevel: string) => {
    switch (riskLevel) {
        case "EX":
            return "EX = Utryddet (Extinct)";
        case "EW":
            return "EW = Utryddet i vill tilstand (Extinct in the wild)";
        case "CR":
            return "CR = Kritisk truet (Critically Endangered)";
        case "EN":
            return "EN = Sterkt truet (Endangered)";
        case "VU":
            return "VU = Sårbar (Vulnerable)";
        case "NT":
            return "NT = Nær truet (Near Threatened)";
        case "LC":
            return "LC = Livskraftig (Least concern)";
        case "DD":
            return "DD = Mangelfullt datagrunnlag (Data deficient)";
        case "NE":
            return "NE = Ikke evaluert (Not evaluated)";
        default:
            return "DD = Mangelfullt datagrunnlag (Data deficient)";
    }
};

interface RiskLevelButtonProps {
    fungus: FungusFromListData;
    buttonStyle?: React.CSSProperties; // new prop for button style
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
    const [riskToolTip, setRiskToolTip] = useState<string | null>(null);

    // Set tooltip based on fungus risk level when component mounts
    useEffect(() => {
        setRiskToolTip(getRiskLevelTooltip(fungus.riskLevel));
    }, [fungus]);

    const [open, setOpen] = useState(false);
    const handleOpenRiskModal = () => setOpen(true);
    const handleCloseRiskModal = () => setOpen(false);

    return (
        <>
            <Tooltip title={riskToolTip}>
                <IconButton
                    onClick={handleOpenRiskModal}
                    aria-label="riskLevel"
                    sx={{
                        outline: "none",
                        ...buttonStyle,
                    }}
                >
                    <img
                        src={getRiskImage(fungus.riskLevel)}
                        height={size}
                        width={size}
                        alt="Risk level icon"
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
