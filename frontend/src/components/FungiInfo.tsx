import {
  Box,
  Container,
  Button,
  Grid,
  IconButton,
  Modal,
  Tooltip,
} from "@mui/material";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints.ts";
import { useEffect, useState } from "react";
import { ObservationList } from "./ObservationList.tsx";
import ClearIcon from "@mui/icons-material/Clear";
import { useQuery } from "@apollo/client";
import { GET_FUNGUS, GetFungusReturnData } from "../api/fungusQueries";
import defaultImage from "/images/default.png";
import { riskLevels, RiskLevel } from "../utils/riskLevels.ts";
import { RiskLevelDisplay } from "./RiskLevelDisplay";

interface Props {
  fungusId: number;
}
import { ImageDisplay } from "./ImageDisplay.tsx";
import { useThemeContext } from "../hooks/useThemeContext.ts";
import RiskLevelButton from "./RiskLevelButton.tsx";

/**
 * A React functional component for displaying details of each mushroom
 *
 * @returns A React functional component displaying details of each mushroom
 */
export const FungiInfo = ({ fungusId }: Props) => {
  const { isScreenMinimumMedium } = useScreenBreakPoints();
  const navigate = useNavigate();
  const [imageDisplayVisible, setImageDisplayVisible] = useState(false);
  const { loading, error, data } = useQuery(GET_FUNGUS, {
    variables: {
      id: fungusId,
    },
  });
  const fungus: GetFungusReturnData = data;
  const { theme, mode } = useThemeContext();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const handleOpenRiskModal = () => setOpen(true);
  const handleCloseRiskModal = () => setOpen(false);
  const [riskLevelData, setRiskLevelData] = useState({
    code: "NE",
    fullFormNorwegian: "",
    fullFormEnglish: "",
    description: "",
  });

  useEffect(() => {
    const riskLevel = fungus?.getFungusBasedOnId?.riskLevel || "NE";
    const fungusRiskLevelData: RiskLevel =
      riskLevels.find((rl) => rl.code === riskLevel) || riskLevels[8];
    setRiskLevelData(fungusRiskLevelData);
  }, [data, fungus]);

  const loadImage = (url: string) => {
    const img = new Image();
    img.src = url;

    img.onload = () => {
      setImageUrl(url);
    };
  };

  // Load the image when the component mounts, and set the name state
  useEffect(() => {
    if (data && fungus && fungus.getFungusBasedOnId) {
      loadImage(`http://localhost:4040/img/${fungusId}.jpg`);
    }
  }, [data, fungus, fungusId]);

  useEffect(() => window.scrollTo({ top: 0 }), []);

  return (
    <Container
      sx={{
        backgroundColor: theme.palette.background.paper,
        pt: 3,
        pb: 4,
        width: "100vw",
        mt: isScreenMinimumMedium ? 14 : 11,
      }}
    >
      <IconButton
        sx={{ float: "right" }}
        onClick={() => navigate("/searchresults")}
      >
        <ClearIcon />
      </IconButton>
      {loading && <Typography variant="h2">Laster...</Typography>}
      {error && <Typography variant="h2">Feil ved lasting av sopp</Typography>}
      {!loading && !error && fungus && fungus.getFungusBasedOnId && (
        <Grid container>
          <Grid item md={7} sm={12} xs={12} sx={{ textAlign: "left", p: 2 }}>
            <Typography variant="subtitle2" color="textSecondary">
              {fungus.getFungusBasedOnId.division},{" "}
              {fungus.getFungusBasedOnId.class},{" "}
              {fungus.getFungusBasedOnId.order},{" "}
              {fungus.getFungusBasedOnId.family},{" "}
              {fungus.getFungusBasedOnId.genus},{" "}
              {fungus.getFungusBasedOnId.subgenus}
            </Typography>
          </Grid>
          <Grid item md={5} sm={12} xs={12} order={{ md: 3 }}>
            <Box
              sx={{
                py: 4,
              }}
            >
              <Tooltip title="Klikk for å åpne fullvisning" arrow>
                <Button onClick={() => setImageDisplayVisible(true)}>
                  <img
                    alt={"Bilde av " + fungus.getFungusBasedOnId.name}
                    src={imageUrl ?? defaultImage}
                    width={isScreenMinimumMedium ? "400px" : "300px"}
                    height="auto"
                    style={{ cursor: "pointer" }}
                  />
                </Button>
              </Tooltip>
              {isScreenMinimumMedium && (
                <Box sx={{ px: 2 }}>
                  <ObservationList
                    fungusId={fungusId}
                    fungusName={fungus.getFungusBasedOnId.name}
                  />
                </Box>
              )}
            </Box>
          </Grid>
          <Grid item md={7} sm={12} xs={12} sx={{ textAlign: "left", p: 2 }}>
            <Typography
              variant="h1"
              color= {
                mode === "light" 
               ? "primary" 
               : "primary.light"
              }
              sx={{
                pt: 1,
                pb: 1,
                fontSize: isScreenMinimumMedium
                  ? "3em"
                  : fungus.getFungusBasedOnId.name.length > 14 // Ensures smaller font size if name is long enough to cover the screen
                  ? "2em"
                  : "2.5em",
                fontWeight: "600",
              }}
            >
              {fungus.getFungusBasedOnId.name}
            </Typography>
            <Typography
              sx={{ pb: 3 }}
              variant="subtitle1"
              color="textSecondary"
            >
              {fungus.getFungusBasedOnId.latinName}
            </Typography>
            <Typography variant="body1" color="textPrimary" paragraph={true}>
              {fungus.getFungusBasedOnId.description}
            </Typography>
            {fungus.getFungusBasedOnId.characteristics.length > 0 && (
              <>
                <Typography variant="h2" sx={{ py: 1, fontSize: 25 }}>
                  Karakteristikker
                </Typography>
                <Typography
                  variant="body1"
                  color="textPrimary"
                  paragraph={true}
                >
                  {fungus.getFungusBasedOnId.characteristics}
                </Typography>
              </>
            )}
            {fungus.getFungusBasedOnId.habitatAndPrevalence.length > 0 && (
              <>
                <Typography variant="h2" sx={{ py: 1, fontSize: 25 }}>
                  Habitat/utbredelse
                </Typography>
                <Typography
                  variant="body1"
                  color="textPrimary"
                  paragraph={true}
                >
                  {fungus.getFungusBasedOnId.habitatAndPrevalence}
                </Typography>
              </>
            )}
            {fungus.getFungusBasedOnId.similarSpecies.length > 0 && (
              <>
                <Typography variant="h2" sx={{ py: 1, fontSize: 25 }}>
                  Lignende arter
                </Typography>
                <Typography
                  variant="body1"
                  color="textPrimary"
                  paragraph={true}
                >
                  {fungus.getFungusBasedOnId.similarSpecies}
                </Typography>
              </>
            )}
            {riskLevelData.code.length > 0 && (
              <>
                <Typography
                  variant="h2"
                  fontSize={25}
                  sx={{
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
                    fungus={fungus.getFungusBasedOnId}
                    size={40}
                    buttonStyle={{ position: "absolute", left: -10 }}
                  />
                  {` ${riskLevelData.fullFormNorwegian}`}
                </Typography>
                <Typography
                  variant="body1"
                  color="textPrimary"
                  paragraph={true}
                >
                  Etter kriterier fra IUCN's rødeliste har{" "}
                  {fungus.getFungusBasedOnId.name} blitt kategorisert under
                  risikovurdering "{riskLevelData.fullFormNorwegian}" (
                  {riskLevelData.code}, {riskLevelData.fullFormEnglish}): "
                  {riskLevelData.description}"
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
                  <div>
                    <RiskLevelDisplay
                      fungusName={fungus.getFungusBasedOnId.name}
                      riskLevel={riskLevelData.code}
                      handleCloseRiskModal={handleCloseRiskModal}
                    />
                  </div>
                </Modal>
              </>
            )}
          </Grid>
        </Grid>
      )}
      {!isScreenMinimumMedium &&
        !loading &&
        !error &&
        fungus &&
        fungus.getFungusBasedOnId && (
          <ObservationList
            fungusId={fungusId}
            fungusName={fungus.getFungusBasedOnId.name}
          />
        )}
      {!loading && !error && fungus && fungus.getFungusBasedOnId && (
        <ImageDisplay
          altText={"Bilde av " + fungus.getFungusBasedOnId.name}
          imageUrl={imageUrl ?? defaultImage}
          displayVisible={imageDisplayVisible}
          setDisplayVisible={setImageDisplayVisible}
        />
      )}
    </Container>
  );
};
