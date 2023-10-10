import { Box, Container, Grid } from "@mui/material";
import { fungiData } from "../utils/fungiData.ts";
import { battleshipGray, blackOlive } from "../utils/colorPalette.ts";
import Typography from "@mui/material/Typography";
import { Navigate } from "react-router-dom";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints.ts";

/**
 * A React functional component for displaying details of each mushroom
 *
 * @returns A React functional component displaying details of each mushroom
 */
export default function FungiInfo(props: { fungiId: string }) {
  const { isScreenMinimumMedium } = useScreenBreakPoints();

  const fungus = fungiData.filter((fungus) => fungus.id === props.fungiId)[0];

  if (fungus === undefined) {
    return <Navigate replace to="/error" />;
  }

  return (
    <>
      <Container
        sx={{
          bgcolor: "#FFF",
          p: 4,
          width: "100vw",
        }}
      >
        <Grid container>
          <Grid item md={7} sm={12} xs={12} sx={{ textAlign: "left" }}>
            <Typography variant="subtitle2" color={battleshipGray}>
              {fungus.classifictation.division}, {fungus.classifictation.class},{" "}
              {fungus.classifictation.order}, {fungus.classifictation.family},{" "}
              {fungus.classifictation.genus}, {fungus.classifictation.subgenus}
            </Typography>
          </Grid>
          <Grid item md={5} sm={12} xs={12} order={{ md: 3 }}>
            <Box
              sx={{
                py: 4,
              }}
            >
              <img
                alt={fungus.name}
                src={"/images/" + fungus.id + ".jpeg"}
                width={isScreenMinimumMedium ? "400px" : "300px"}
                height="auto"
              />
            </Box>
          </Grid>
          <Grid item md={7} sm={12} xs={12} sx={{ textAlign: "left" }}>
            <Typography variant="subtitle1" color={battleshipGray}>
              {fungus.latinName}
            </Typography>
            <Typography
              variant="h2"
              color={blackOlive}
              sx={{
                pb: 2,
                fontSize: isScreenMinimumMedium ? "3em" : "2.5em",
                fontWeight: "600",
              }}
            >
              {fungus.name}
            </Typography>
            <Typography variant="body1" color={blackOlive} paragraph={true}>
              {fungus.description}
            </Typography>
            <Typography variant="body1" color={blackOlive} paragraph={true}>
              {fungus.characteristics}
            </Typography>
            <Typography variant="body1" color={blackOlive} paragraph={true}>
              {fungus.habitatAndPrevalence}
            </Typography>
            <Typography variant="body1" color={blackOlive} paragraph={true}>
              {fungus.similarSpecies}
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
