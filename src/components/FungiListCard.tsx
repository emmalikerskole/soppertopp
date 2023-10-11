import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Box, Button, CardActionArea, CardActions } from "@mui/material";
import { FungiSpecies } from "../utils/fungiData";
import { Link } from "react-router-dom";
import { blackOlive, flame } from "../utils/colorPalette";
import IconButton from "@mui/material/IconButton";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { useEffect } from "react";

interface FungiCardProps {
  fungus: FungiSpecies;
}

export const FungiCard = ({ fungus }: FungiCardProps) => {
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);
  const [riskIconUrl, setRiskIconUrl] = React.useState<string | null>(null);
  const { isScreenMinimumSmall } = useScreenBreakPoints();

  const loadImage = (url: string) => {
    const img = new Image();
    img.src = url;

    img.onload = () => {
      setImageUrl(url);
    };
  };

  const loadRiskIcon = (url: string) => {
    const img = new Image();
    img.src = url;

    img.onload = () => {
      setRiskIconUrl(url);
    };
  };

  useEffect(() => {
    loadImage(`/images/${fungus.id}.jpg`);
    loadRiskIcon(`src/icons/risk_${fungus.riskLevel}_base.png`);
  }, [fungus]);

  return (
    <Card
      variant="outlined"
      sx={{
        width: isScreenMinimumSmall ? 345 : 290,
        height: isScreenMinimumSmall ? 355 : 265,
        margin: 1,
      }}
    >
      <Link to={`/fungi/${fungus.id}`}>
        <CardActionArea>
          <CardMedia
            component="img"
            width={"345px"}
            height={isScreenMinimumSmall ? "240px" : "150px"}
            image={imageUrl || "/images/default.jpg"}
            alt={fungus.name}
          />
          <CardContent
            sx={{
              textAlign: "left",
              height: "38px",
              overflow: "hidden",
            }}
          >
            <Typography
              variant="h6"
              component="div"
              noWrap
              color={blackOlive}
              sx={{ marginTop: "-3px" }}
            >
              {fungus.name}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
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
            <Button size="small" style={{ color: flame }}>
              {"Les mer"}
            </Button>
          </Link>
          <Button size="small" style={{ color: flame }}>
            {"Meld funn"}
          </Button>
        </Box>
      </CardActions>
      <IconButton
        aria-label="riskLevel"
        style={{
          position: "relative",
          bottom: "148px",
          left: "120px",
        }}
      >
        <img 
          src={riskIconUrl || "src/icons/risk_DD_base.png"} 
            
          height={50} width={50} alt="Risk level icon" 
        />
      </IconButton>
    </Card>
  );
};
