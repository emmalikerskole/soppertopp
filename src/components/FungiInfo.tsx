import { Box } from "@mui/material";
import { fungiData } from "../utils/fungiData.ts";
import { battleshipGray, blackOlive } from "../utils/colorPalette.ts";
import Typography from "@mui/material/Typography";
import { Navigate } from "react-router-dom";

/**
 * A React functional component for displaying details of each mushroom
 *
 * @returns A React functional component displaying details of each mushroom
 */
export default function FungiInfo(props: { fungiId: string }) {
  const fungus = fungiData.filter((fungus) => fungus.id === props.fungiId)[0];

  if (fungus === undefined) {
    return <Navigate replace to="/error" />;
  }

  return (
    <Box>
      <Box sx={{ bgcolor: "#FFF", p: 4 }}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Box
            sx={{
              p: 2,
              textAlign: "left",
              maxWidth: "650px",
            }}
          >
            <Typography variant="subtitle2" color={battleshipGray}>
              {fungus.classifictation.division}, {fungus.classifictation.class},{" "}
              {fungus.classifictation.order}, {fungus.classifictation.family},{" "}
              {fungus.classifictation.genus}, {fungus.classifictation.subgenus}
            </Typography>
            <Typography variant="subtitle1" color={battleshipGray}>
              {fungus.latinName}
            </Typography>
            <Typography variant="h2" color={blackOlive}>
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
          </Box>
          <Box
            sx={{
              p: 2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                p: 2,
              }}
            >
              <figure>
                <img
                  alt={fungus.name}
                  src={"/images/" + fungus.id + ".jpeg"}
                  width="400px"
                  height="auto"
                />
                <figcaption>Bilde: {fungus.name}</figcaption>
              </figure>
            </Box>
            <Box
              sx={{
                p: 2,
              }}
            >
              <div>Her kan funn modulen være</div>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
