import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import {
  Box,
  Button,
  CardActionArea,
  CardActions,
  Modal,
  Tooltip,
} from "@mui/material";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { useEffect, useState } from "react";
import RiskLevelDisplay from "./RiskLevelDisplay";
import { useSetRecoilState } from "recoil";
import {
  selectedFungusIdForObservationState,
  selectedFungusNameForObservationState,
} from "../states/observationInputState";
import { FungusFromListData } from "../api/fungusQueries";
import cr from "/icons/risk_CR_base.png";
import dd from "/icons/risk_DD_base.png";
import en from "/icons/risk_EN_base.png";
import ew from "/icons/risk_EW_base.png";
import ex from "/icons/risk_EX_base.png";
import lc from "/icons/risk_LC_base.png";
import ne from "/icons/risk_NE_base.png";
import nt from "/icons/risk_NT_base.png";
import vu from "/icons/risk_VU_base.png";
import defaultImage from "/images/default.png";
import { useThemeContext } from "../hooks/useThemeContext";


const getRiskImage = (riskLevel: string) => {
  switch (riskLevel) {
    case "CR":
      return cr;
    case "DD":
      return dd;
    case "EN":
      return en;
    case "EW":
      return ew;
    case "EX":
      return ex;
    case "LC":
      return lc;
    case "NE":
      return ne;
    case "NT":
      return nt;
    case "VU":
      return vu;
    default:
      return dd;
  }
};

// Get a tooltip based on the fungus' risk level
const getRiskLevelTooltip = (riskLevel: string) => {
  switch (riskLevel) {
    case "EX":
      return "EX = Utryddet (Extinct)";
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

interface FungiCardProps {
  fungus: FungusFromListData;
  setIsNewObservationFormVisible: (b: boolean) => void;
}
export const FungiCard = ({
  fungus,
  setIsNewObservationFormVisible,
}: FungiCardProps) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [riskToolTip, setRiskToolTip] = useState<string | null>(null);
  const { isScreenMinimumSmall } = useScreenBreakPoints();
  const [open, setOpen] = useState(false);
  const handleOpenRiskModal = () => setOpen(true);
  const handleCloseRiskModal = () => setOpen(false);
  const setSelectedFungusIdForObservation = useSetRecoilState(
    selectedFungusIdForObservationState,
  );
  const setSelectedFungusNameForObservation = useSetRecoilState(
    selectedFungusNameForObservationState,
  );
  const { theme } = useThemeContext();

  const loadImage = (url: string) => {
    const img = new Image();
    img.src = url;
    img.onload = () => {
      setImageUrl(url);
    };
    img.onerror = () => {
      setImageUrl(null);
    };
  };

  useEffect(() => {
    loadImage(`http://localhost:4040/img/${fungus.id}.jpg`);
    setRiskToolTip(getRiskLevelTooltip(fungus.riskLevel));
  }, [fungus]);

  const handleNewObservation = () => {
    setSelectedFungusIdForObservation(parseInt(fungus.id.toString()));
    setSelectedFungusNameForObservation(fungus.name);
    setIsNewObservationFormVisible(true);
  };

  return (
    <Card
      variant="outlined"
      sx={{
        width: isScreenMinimumSmall ? 345 : 290,
        height: isScreenMinimumSmall ? 355 : 265,
        margin: 1,
        borderColor: theme.palette.background.paper,
      }}
    >
      <Link to={`/fungi/${fungus.id}`}>
        <CardActionArea>
          <CardMedia
            component="img"
            width={"345px"}
            height={isScreenMinimumSmall ? "240px" : "150px"}
            image={imageUrl ?? defaultImage}
            alt={fungus.name}
          />
          <CardContent
            sx={{
              textAlign: "left",
              height: "70px",
            }}
          >
            <Typography
              variant="h6"
              component="div"
              noWrap
              color="textPrimary"
              sx={{ marginTop: "-3px" }}
            >
              {fungus.name}
            </Typography>
            <Typography
              variant="body2"
              color="textPrimary"
              sx={{ fontStyle: "italic" }}
            >
              {fungus.latinName}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Link>
      <CardActions>
        <Box display="flex" justifyContent="space-between" width="100%">
          <Link to={`/fungi/${fungus.id}`}>
            <Button size="small">
              <Typography 
                variant="button" 
                color={theme.palette.mode === "light" ? "primary" : "text.primary"}
                >
                Les mer
              </Typography>
            </Button>
          </Link>
          <Button onClick={handleNewObservation} size="small">
            <Typography 
              variant="button" 
              color={theme.palette.mode === "light" ? "primary" : "text.primary"}
              >
              Meld funn
            </Typography>
          </Button>
        </Box>
      </CardActions>
      <Tooltip title={riskToolTip}>
        <IconButton
          onClick={handleOpenRiskModal}
          aria-label="riskLevel"
          style={{
            position: "relative",
            bottom: "150px",
            left: "120px",
            outline: "none",
          }}
        >
          <img
            src={getRiskImage(fungus.riskLevel)}
            height={50}
            width={50}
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
    </Card>
  );
};
