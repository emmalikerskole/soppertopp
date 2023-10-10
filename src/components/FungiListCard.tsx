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

interface FungiCardProps {
  fungus: FungiSpecies;
}

/**
 * A React functional component for a fungi card
 *
 * @param fungus A FungiSpecies object containing information about a fungus
 *
 * @returns A React functional component for a fungi card
 */
export const FungiCard = ({ fungus }: FungiCardProps) => {
  const [imageUrl, setImageUrl] = React.useState<string | null>(null);
  const { isScreenMinimumSmall } = useScreenBreakPoints();

  // Function for loading the card's image
  const loadImage = (url: string) => {
    const img = new Image();
    img.src = url;

    img.onload = () => {
      setImageUrl(url);
    };
  };

  // Load the image when the component mounts
  React.useEffect(() => {
    // List of possible image extensions that should be tried
    const imageExtensions = ["jpeg", "jpg", "png"];

    for (const extension of imageExtensions) {
      const potentialImageUrl = `/images/${fungus.id}.${extension}`;
      loadImage(potentialImageUrl);
    }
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
            image={imageUrl || "/images/default.png"}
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
          backgroundColor: "white",
          border: "solid",
          borderColor: blackOlive,
          borderWidth: "2px",
          position: "relative",
          bottom: "142px",
          left: "120px",
          fontSize: "1.2em",
        }}
      >
        {fungus.riskLevel}
      </IconButton>
    </Card>
  );
};
