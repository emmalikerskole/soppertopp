import { KeyboardArrowUp, KeyboardArrowDown } from "@mui/icons-material";
import {
    Box,
    Typography,
    ButtonGroup,
    IconButton,
    Tooltip,
} from "@mui/material";
import { NewObservationForm } from "../observationForm/NewObservationForm";
import { ObservationsMap } from "./ObservationsMap";
import { useState } from "react";
import { useThemeContext } from "../../hooks/useThemeContext";
import AddIcon from "@mui/icons-material/Add";
import PublicIcon from "@mui/icons-material/Public";

interface Props {
    handleOrderChange: (value: "asc" | "desc") => void;
    matches: number;
    order: "asc" | "desc";
    fungusName: string;
    fungusId: number;
}

/**
 * A React functional component for observation list options. Contains a button for sorting based
 * on date, a button for showing a map of all observations, and a button for adding a new
 * observation
 *
 * @param handleOrderChange (value: "asc" | "desc") => void - A callback function to call when the
 * order change button is pressed
 * @param matches number - The number of observations in the list
 * @param order "asc" | "desc" - The current sorting order
 * @param fungusName string - The name of the fungus currently displayed
 * @param fungusId number - The ID of the fungus currently displayed
 * @returns A React functional component
 */
export const ObservationListHeader = ({
    handleOrderChange,
    matches,
    order,
    fungusName,
    fungusId,
}: Props) => {
    const [newObservationFormVisible, setNewObservationFormVisible] =
        useState(false);
    const [observationsMapVisible, setObservationsMapVisible] = useState(false);
    const { theme } = useThemeContext();

    return (
        <Box
            sx={{
                width: "100%",
                backgroundColor: theme.palette.background.paper,
                paddingTop: "25px",
                display: "flex",
                justifyContent: "space-between",
                position: "relative",
            }}
        >
            <Typography
                color="textPrimary"
                sx={{ paddingLeft: "25px", paddingTop: "10px", fontSize: 18 }}
                variant="h2"
            >
                Observasjoner ({matches})
            </Typography>
            <ButtonGroup>
                {order === "asc" ? (
                    <Tooltip title="Eldste dato først" arrow>
                        <IconButton
                            sx={{ marginRight: "7.5px" }}
                            onClick={() => handleOrderChange("desc")}
                        >
                            <KeyboardArrowUp />
                        </IconButton>
                    </Tooltip>
                ) : (
                    <Tooltip title="Nyeste dato først" arrow>
                        <IconButton
                            sx={{ marginRight: "7.5px" }}
                            onClick={() => handleOrderChange("asc")}
                        >
                            <KeyboardArrowDown />
                        </IconButton>
                    </Tooltip>
                )}
                <Tooltip title="Klikk for å åpne observasjonskart" arrow>
                    <IconButton
                        sx={{ marginRight: "7.5px" }}
                        onClick={() => setObservationsMapVisible(true)}
                    >
                        <PublicIcon />
                    </IconButton>
                </Tooltip>
                <Tooltip title="Klikk for å melde et nytt funn" arrow>
                    <IconButton
                        sx={{ marginRight: "25px" }}
                        onClick={() => setNewObservationFormVisible(true)}
                    >
                        <AddIcon />
                    </IconButton>
                </Tooltip>
            </ButtonGroup>
            <ObservationsMap
                fungusName={fungusName}
                displayVisible={observationsMapVisible}
                setDisplayVisible={setObservationsMapVisible}
                fungusId={fungusId}
            />
            <NewObservationForm
                fungusId={fungusId}
                fungusName={fungusName}
                displayVisible={newObservationFormVisible}
                setDisplayVisible={setNewObservationFormVisible}
            />
        </Box>
    );
};
