import {
    Box,
    Dialog,
    DialogContent,
    DialogTitle,
    IconButton,
    Tooltip,
    Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { useQuery } from "@apollo/client";
import {
    GET_OBSERVATION,
    GetObservationReturnData,
} from "../../api/observationQueries";
import { useRecoilValue } from "recoil";
import { selectedFungusNameForObservationState } from "../../states/observationInputState";
import { ImageDisplay } from "../utilComponents/ImageDisplay";
import { useEffect, useState } from "react";
import defaultImage from "/images/default.png";
import { markerIcon } from "../../utils/leafletMarkerIcon";
import { useThemeContext } from "../../hooks/useThemeContext";
import { LeafletBaseMap } from "./LeafletBaseMap";

interface Props {
    observationId: number;
    displayVisible: boolean;
    setDisplayVisible: (a: boolean) => void;
}

/**
 * A React functional component for a dialog box displaying a user observtion of a fungi.
 * Displays basic information, an image, and a Leaflet map with the location of the observation.
 *
 * @param observation A UserObservation object
 * @param displayVisible A boolean denoting whether the dialog box should be visible or not
 * @param setDisplayVisible A callback function setting the displayVisible boolean
 *
 * @returns A React functional component
 */
export const ObservationDisplay = ({
    observationId,
    displayVisible,
    setDisplayVisible,
}: Props) => {
    const { error, loading, data } = useQuery(GET_OBSERVATION, {
        variables: {
            id: observationId,
        },
        skip: !displayVisible,
    });
    const observationData: GetObservationReturnData = data;
    const selectedFungusNameForObservation = useRecoilValue(
        selectedFungusNameForObservationState
    );
    const coordinates = {
        lat: observationData ? observationData.getObservationBasedOnId.lat : 0,
        lng: observationData ? observationData.getObservationBasedOnId.long : 0,
    };
    const { isScreenMinimumSmall } = useScreenBreakPoints();
    const [imageDisplayVisible, setImageDisplayVisible] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const { theme, mode } = useThemeContext();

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

    // Load the image when the component mounts, and set the name state
    useEffect(() => {
        if (
            data &&
            observationData &&
            observationData.getObservationBasedOnId
        ) {
            loadImage(
                `http://it2810-62.idi.ntnu.no:4040/obs/${observationId}.jpg`
            );
        }
    }, [data, observationData, observationId]);

    return (
        <Dialog
            open={displayVisible}
            onClose={() => setDisplayVisible(false)}
            fullWidth={true}
            sx={{
                "& .MuiPaper-root": {
                    background:
                        theme.palette.mode === "light"
                            ? theme.palette.background.paper
                            : theme.palette.background.default,
                },
            }}
        >
            <DialogTitle sx={{ mr: 4, mt: 1 }}>
                Observasjon av {selectedFungusNameForObservation}
            </DialogTitle>
            <Tooltip arrow title="Lukk observasjonsvisning">
                <IconButton
                    aria-label="Lukk observasjonvisning"
                    onClick={() => setDisplayVisible(false)}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[500],
                    }}
                >
                    <CloseIcon />
                </IconButton>
            </Tooltip>
            {loading ? (
                <DialogContent>
                    <Typography>Laster ...</Typography>
                </DialogContent>
            ) : error ? (
                <DialogContent sx={{ overflow: "visible" }}>
                    <Typography>
                        Det skjedde en feil ved henting av observasjonen:{" "}
                        {error.message}
                    </Typography>
                </DialogContent>
            ) : data ? (
                <Box>
                    <DialogContent sx={{ overflow: "visible" }}>
                        <Typography
                            variant="body2"
                            color={
                                mode === "light" ? "primary" : "primary.light"
                            }
                        >
                            {observationData.getObservationBasedOnId
                                .observerName + " "}
                            (
                            {observationData.getObservationBasedOnId.date
                                .split(".")
                                .reverse()
                                .join(".")}
                            )
                        </Typography>
                    </DialogContent>
                    <DialogContent
                        dividers
                        sx={{
                            py: 3,
                            overflowY: "scroll",
                            display: isScreenMinimumSmall ? "flex" : "block",
                        }}
                    >
                        <Tooltip
                            title="Klikk for å åpne fullvisning"
                            arrow
                            placement="top"
                        >
                            {imageUrl ? (
                                <img
                                    src={imageUrl ?? defaultImage}
                                    alt="Bilde av observasjonen"
                                    onClick={() => setImageDisplayVisible(true)}
                                    style={{
                                        objectFit: "cover",
                                        width: isScreenMinimumSmall
                                            ? "50%"
                                            : "100%",
                                        height: isScreenMinimumSmall
                                            ? "200px"
                                            : "auto",
                                        cursor: "pointer",
                                    }}
                                />
                            ) : (
                                <></>
                            )}
                        </Tooltip>
                        <Typography
                            variant="body2"
                            width={
                                !isScreenMinimumSmall || !imageUrl
                                    ? "100%"
                                    : "50%"
                            }
                            sx={{
                                pl: imageUrl && isScreenMinimumSmall ? 2 : 0,
                                pt: isScreenMinimumSmall ? 0 : 2,
                            }}
                        >
                            {
                                observationData.getObservationBasedOnId
                                    .description
                            }
                        </Typography>
                    </DialogContent>
                    <LeafletBaseMap
                        centerCoordinates={coordinates}
                        style={{
                            width: "100%",
                            height: "50vh",
                        }}
                    >
                        <Marker
                            icon={markerIcon}
                            position={coordinates}
                        ></Marker>
                    </LeafletBaseMap>
                    <ImageDisplay
                        altText={"Bilde av observasjonen"}
                        imageUrl={imageUrl ?? defaultImage}
                        displayVisible={imageDisplayVisible}
                        setDisplayVisible={setImageDisplayVisible}
                    />
                </Box>
            ) : (
                <DialogContent>
                    <Typography>Data ikke tilgjengelig</Typography>
                </DialogContent>
            )}
        </Dialog>
    );
};
