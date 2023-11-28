import {
    Divider,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Tooltip,
} from "@mui/material";
import { useState } from "react";
import "leaflet/dist/leaflet.css";
import { ObservationDisplay } from "./ObservationDisplay";

interface Props {
    observation: {
        id: number;
        observerName: string;
        date: string;
    };
}

/**
 * A React functional component for a user observation object, displayed as a list element.
 *
 * @param observation The UserObservation object to display
 *
 * @returns A React functional component
 */
export const ObservationListItem = ({ observation }: Props) => {
    const [expandedInfoOpen, setExpandedInfoOpen] = useState(false);
    const originalDateString = observation.date;
    const [year, month, day] = originalDateString.split(".");
    const reformattedDateString = `${day}.${month}.${year}`;

    return (
        <>
            <ListItem>
                <Tooltip
                    arrow
                    title={
                        "Klikk for å lese mer om " +
                        observation.observerName +
                        "'s observasjon"
                    }
                >
                    <ListItemButton
                        onClick={() => setExpandedInfoOpen(true)}
                        aria-label={
                            "Observasjon " +
                            reformattedDateString +
                            ": " +
                            observation.observerName +
                            "'s observasjon"
                        }
                    >
                        <ListItemText primary={reformattedDateString} />
                        <ListItemIcon>{observation.observerName}</ListItemIcon>
                    </ListItemButton>
                </Tooltip>
                <ObservationDisplay
                    observationId={observation.id}
                    displayVisible={expandedInfoOpen}
                    setDisplayVisible={setExpandedInfoOpen}
                />
            </ListItem>
            <Divider />
        </>
    );
};
