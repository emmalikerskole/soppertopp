import {
    Box,
    Dialog,
    DialogTitle,
    IconButton,
    Tooltip,
    Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Marker, Tooltip as LeafletToolTip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { ObservationDisplay } from "./ObservationDisplay";
import { useState } from "react";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { useQuery } from "@apollo/client";
import {
    GET_OBSERVATIONS_FOR_MAP,
    ObservationFromMapData,
} from "../../api/observationQueries";
import { markerIcon } from "../../utils/leafletMarkerIcon";
import { LeafletBaseMap } from "./LeafletBaseMap";

interface Props {
    fungusName: string;
    fungusId: number;
    displayVisible: boolean;
    setDisplayVisible: (a: boolean) => void;
}

/**
 * A React functional component for a dialog box displaying a map marked with all observations of a fungus.
 * Clicking on a marker opens a dialog box displaying the observation.
 *
 * @param fungusName The name of the fungus to display observations for
 * @param observations An array of UserObservation objects
 * @param displayVisible A boolean denoting whether the dialog box should be visible or not
 * @param setDisplayVisible A callback function setting the displayVisible boolean
 *
 * @returns A React functional component
 */
export const ObservationsMap = ({
    fungusName,
    fungusId,
    displayVisible,
    setDisplayVisible,
}: Props) => {
    const initialCoordinates = {
        lat: parseFloat("70"),
        lng: parseFloat("17"),
    };
    const [clickedObservationId, setClickedObservationId] = useState<number>();
    const [expandedInfoOpen, setExpandedInfoOpen] = useState(false);
    const handleMarkerClick = (observationId: number) => {
        setClickedObservationId(observationId);
        setExpandedInfoOpen(true);
    };
    const { isScreenMinimumSmall } = useScreenBreakPoints();
    const { data } = useQuery(GET_OBSERVATIONS_FOR_MAP, {
        variables: {
            fungusId: fungusId,
        },
        skip: !displayVisible,
    });

    const listData =
        data && data.getObservationsOfFungiId
            ? data.getObservationsOfFungiId
            : {
                  observations: [],
                  matches: 0,
              };

    const { observations, matches } = listData;

    return (
        <Dialog
            open={displayVisible}
            onClose={() => setDisplayVisible(false)}
            fullWidth={true}
            maxWidth={isScreenMinimumSmall ? "lg" : "xl"}
        >
            <DialogTitle sx={{ mr: 2, fontSize: 18 }}>
                Observasjonskart for {fungusName} ({matches})
            </DialogTitle>
            <Tooltip arrow title="Lukk kartvisning">
                <IconButton
                    aria-label="Lukk kartvisning"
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
            <Box sx={{ minHeight: "100%", minWidth: "100%", display: "block" }}>
                <LeafletBaseMap
                    centerCoordinates={initialCoordinates}
                    style={{
                        width: "100%",
                        height: "70vh",
                        maxHeight: "1200px",
                    }}
                >
                    {listData &&
                        observations.map(
                            (
                                observation: ObservationFromMapData,
                                index: number
                            ) => (
                                <Marker
                                    icon={markerIcon}
                                    key={index}
                                    position={{
                                        lat: observation.lat,
                                        lng: observation.long,
                                    }}
                                    alt={`Observasjon fra ${observation.observerName} den ${observation.date}`}
                                    eventHandlers={{
                                        click: () =>
                                            handleMarkerClick(observation.id),
                                    }}
                                >
                                    <LeafletToolTip>
                                        <Box
                                            style={{
                                                textAlign: "center",
                                                display: "flex",
                                                flexDirection: "column",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <Typography variant="body2">
                                                {observation.observerName}
                                            </Typography>
                                            <Typography variant="body2">
                                                {observation.date}
                                            </Typography>
                                        </Box>
                                    </LeafletToolTip>
                                </Marker>
                            )
                        )}
                </LeafletBaseMap>
                {clickedObservationId && (
                    <ObservationDisplay
                        observationId={clickedObservationId}
                        displayVisible={expandedInfoOpen}
                        setDisplayVisible={setExpandedInfoOpen}
                    />
                )}
            </Box>
        </Dialog>
    );
};
