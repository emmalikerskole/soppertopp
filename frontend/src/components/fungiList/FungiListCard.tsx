import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Box, Button, CardActionArea, CardActions } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { useEffect, useState } from "react";
import { useSetRecoilState } from "recoil";
import {
    selectedFungusIdForObservationState,
    selectedFungusNameForObservationState,
} from "../../states/observationInputState";
import { FungusFromListData } from "../../api/fungusQueries";
import defaultImage from "/images/default.png";
import { useThemeContext } from "../../hooks/useThemeContext";
import { RiskLevelButton } from "../utilComponents/RiskLevelButton";
import { scrollState } from "../../states/scrollState";

interface FungiCardProps {
    fungus: FungusFromListData;
    setIsNewObservationFormVisible: (b: boolean) => void;
}
export const FungiCard = ({
    fungus,
    setIsNewObservationFormVisible,
}: FungiCardProps) => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const { isScreenMinimumSmall } = useScreenBreakPoints();
    const setSelectedFungusIdForObservation = useSetRecoilState(
        selectedFungusIdForObservationState
    );
    const setSelectedFungusNameForObservation = useSetRecoilState(
        selectedFungusNameForObservationState
    );
    const { theme } = useThemeContext();
    const navigate = useNavigate();
    const setScrollPosition = useSetRecoilState(scrollState);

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
        loadImage(`http://it2810-62.idi.ntnu.no:4040/img/${fungus.id}.jpg`);
    }, [fungus]);

    /**
     * Handles request for adding a new observation of the given fungus id
     */
    const handleNewObservation = () => {
        setSelectedFungusIdForObservation(parseInt(fungus.id.toString()));
        setSelectedFungusNameForObservation(fungus.name);
        setIsNewObservationFormVisible(true);
    };

    /**
     * Navigates to the fungus info page of the given fungus id. Also saves the scroll position on
     * the page to a global state.
     */
    const navigateToFungusInfo = () => {
        setScrollPosition(window.scrollY);
        navigate(`/fungi/${fungus.id}`);
    };

    return (
        <Card
            variant="outlined"
            sx={{
                width: isScreenMinimumSmall ? 345 : 290,
                height: isScreenMinimumSmall ? 355 : 265,
                margin: 1,
                borderColor: theme.palette.background.paper,
                position: "relative",
            }}
        >
            <CardActionArea
                onClick={navigateToFungusInfo}
                aria-label={"Åpne info-side for " + fungus.name}
            >
                <CardMedia
                    component="img"
                    width={"345px"}
                    height={isScreenMinimumSmall ? "240px" : "150px"}
                    image={imageUrl ?? defaultImage}
                    alt={
                        imageUrl
                            ? "Bilde av " + fungus.name
                            : "Bilde ikke tilgjengelig for " + fungus.name
                    }
                />
            </CardActionArea>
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
            <CardActions>
                <Box display="flex" justifyContent="space-between" width="100%">
                    <Button
                        size="small"
                        onClick={navigateToFungusInfo}
                        aria-label={"Les mer om " + fungus.name}
                    >
                        <Typography
                            variant="button"
                            color={
                                theme.palette.mode === "light"
                                    ? "primary"
                                    : "text.primary"
                            }
                        >
                            Les mer
                        </Typography>
                    </Button>
                    <Button
                        size="small"
                        onClick={handleNewObservation}
                        aria-label={"Meld funn av " + fungus.name}
                    >
                        <Typography
                            variant="button"
                            color={
                                theme.palette.mode === "light"
                                    ? "primary"
                                    : "text.primary"
                            }
                        >
                            Meld funn
                        </Typography>
                    </Button>
                </Box>
            </CardActions>
            <RiskLevelButton
                fungus={fungus}
                buttonStyle={{ bottom: "150px", left: "120px" }}
                size={50}
            />
        </Card>
    );
};
