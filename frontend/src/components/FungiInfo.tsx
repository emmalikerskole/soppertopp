import { Box, Container, Grid, IconButton, Tooltip } from "@mui/material";
import { fungiData } from "../utils/fungiData.ts";
import { battleshipGray, blackOlive, flame } from "../utils/colorPalette.ts";
import Typography from "@mui/material/Typography";
import { Navigate, useNavigate } from "react-router-dom";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints.ts";
import { useEffect, useState } from "react";
import { ObservationList } from "./ObservationList.tsx";
import ClearIcon from "@mui/icons-material/Clear";
import { ImageDisplay } from "./ImageDisplay.tsx";

/**
 * A React functional component for displaying details of each mushroom
 *
 * @returns A React functional component displaying details of each mushroom
 */
export default function FungiInfo(props: { fungiId: string }) {
  const { isScreenMinimumMedium } = useScreenBreakPoints();
  const navigate = useNavigate();
  const [imageDisplayVisible, setImageDisplayVisible] = useState(false);

  const fungus = fungiData.filter((fungus) => fungus.id === props.fungiId)[0];
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  if (fungus === undefined) {
    return <Navigate replace to="/error" />;
  }

  const loadImage = (url: string) => {
    const img = new Image();
    img.src = url;

    img.onload = () => {
      setImageUrl(url);
    };
  };

  // Load the image when the component mounts
  useEffect(() => {
    loadImage(`/images/${fungus.id}.jpg`);
  }, [fungus]);

  useEffect(() => window.scrollTo({ top: 0 }), []);

  return (
    <Container
      sx={{
        bgcolor: "#FFF",
        pt: 3,
        pb: 4,
        width: "100vw",
        mt: 15,
      }}
    >
      <IconButton
        sx={{ float: "right" }}
        onClick={() => navigate("/searchresults")}
      >
        <ClearIcon />
      </IconButton>
      <Grid container>
        <Grid item md={7} sm={12} xs={12} sx={{ textAlign: "left", p: 2 }}>
          <Typography variant="subtitle2" color={battleshipGray}>
            {fungus.classification.division}, {fungus.classification.class},{" "}
            {fungus.classification.order}, {fungus.classification.family},{" "}
            {fungus.classification.genus}, {fungus.classification.subgenus}
          </Typography>
        </Grid>
        <Grid item md={5} sm={12} xs={12} order={{ md: 3 }}>
          <Box
            sx={{
              py: 4,
            }}
          >
          <Tooltip title="Klikk for å åpne fullvisning" arrow>
            <img
              alt={"Bilde av " + fungus.name}
              src={imageUrl ?? "/images/default.jpg"}
              width={isScreenMinimumMedium ? "400px" : "300px"}
              height="auto"
              onClick={() => setImageDisplayVisible(true)}
              style={{ cursor: 'pointer' }}
            />
          </Tooltip>
            {isScreenMinimumMedium && (
              <Box sx={{ px: 2 }}>
                <ObservationList
                  fungusId={fungus.id}
                  fungusName={fungus.name}
                />
              </Box>
            )}
          </Box>
        </Grid>
        <Grid item md={7} sm={12} xs={12} sx={{ textAlign: "left", p: 2 }}>
          <Typography
            variant="h2"
            color={blackOlive}
            sx={{
              pt: 1,
              pb: 1,
              fontSize: isScreenMinimumMedium ? "3em" : "2.5em",
              fontWeight: "600",
              color: flame,
            }}
          >
            {fungus.name}
          </Typography>
          <Typography sx={{ pb: 3 }} variant="subtitle1" color={battleshipGray}>
            {fungus.latinName}
          </Typography>
          <Typography variant="body1" color={blackOlive} paragraph={true}>
            {fungus.description}
          </Typography>
          {fungus.characteristics.length > 0 && (
            <>
              <Typography variant="h6" sx={{ py: 1 }}>
                Karakteristikker
              </Typography>
              <Typography variant="body1" color={blackOlive} paragraph={true}>
                {fungus.characteristics}
              </Typography>
            </>
          )}
          {fungus.habitatAndPrevalence.length > 0 && (
            <>
              <Typography variant="h6" sx={{ py: 1 }}>
                Habitat/utbredelse
              </Typography>
              <Typography variant="body1" color={blackOlive} paragraph={true}>
                {fungus.habitatAndPrevalence}
              </Typography>
            </>
          )}
          {fungus.similarSpecies.length > 0 && (
            <>
              <Typography variant="h6" sx={{ py: 1 }}>
                Lignende arter
              </Typography>
              <Typography variant="body1" color={blackOlive} paragraph={true}>
                {fungus.similarSpecies}
              </Typography>
            </>
          )}
        </Grid>
      </Grid>
      {!isScreenMinimumMedium && (
        <ObservationList fungusId={fungus.id} fungusName={fungus.name} />
      )}
      <ImageDisplay
        altText={"Bilde av " + fungus.name}
        imageUrl = {imageUrl ?? "/images/default.jpg"}
        displayVisible={imageDisplayVisible}
        setDisplayVisible={setImageDisplayVisible}
      />
    </Container>
  );
}
