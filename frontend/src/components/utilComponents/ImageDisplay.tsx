import { Button, Dialog, Tooltip } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import "leaflet/dist/leaflet.css";
import defaultImage from "/images/default.png";

interface Props {
    imageUrl: string;
    altText: string;
    displayVisible: boolean;
    setDisplayVisible: (a: boolean) => void;
}

/**
 * A React functional component for displaying a full view of an image.
 *
 * @param imageUrl A string containing the url of the image to be displayed
 * @param altText A string containing the alt text of the image to be displayed
 * @param displayVisible A boolean denoting whether the dialog box should be visible or not
 * @param setDisplayVisible A callback function setting the displayVisible boolean
 */
export const ImageDisplay = ({
    imageUrl,
    altText,
    displayVisible,
    setDisplayVisible,
}: Props) => {
    return (
        <Dialog
            open={displayVisible}
            onClose={() => setDisplayVisible(false)}
            PaperProps={{
                sx: {
                    maxWidth: "100vw",
                    maxHeight: "100vh",
                },
            }}
        >
            <Tooltip arrow title="Lukk bildvisning">
                <Button
                    size="medium"
                    variant="contained"
                    aria-label="Lukk bildevisning"
                    disableElevation
                    onClick={() => setDisplayVisible(false)}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[800],
                        maxWidth: "32px",
                        minWidth: "32px",
                        minHeight: "32px",
                        maxHeight: "32px",
                        borderRadius: "50%",
                        backgroundColor: "rgba(255,255,255, 0.65)",
                        ":hover": {
                            backgroundColor: "rgba(255,255,255, 0.8)",
                            color: (theme) => theme.palette.grey[800],
                        },
                    }}
                >
                    <CloseIcon />
                </Button>
            </Tooltip>
            <img
                src={imageUrl ?? defaultImage}
                alt={altText + " (fullvisning)"}
                style={{
                    maxWidth: "100vw",
                    maxHeight: "100vh",
                }}
            />
        </Dialog>
    );
};
