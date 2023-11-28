import { Button, Tooltip } from "@mui/material";
import defaultImage from "/images/default.png";
import { useEffect, useState } from "react";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { ImageDisplay } from "../utilComponents/ImageDisplay";

interface Props {
    fungusName: string;
    fungusId: number;
}

/**
 * A React functional component for displaying an image of a fungus and enabling enlargement of it.
 *
 * @param fungusName string
 * @param fungusId number
 *
 * @returns A React functional component
 */
export const FungusInfoImage = ({ fungusName, fungusId }: Props) => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [imageDisplayVisible, setImageDisplayVisible] = useState(false);
    const { isScreenMinimumMedium } = useScreenBreakPoints();

    /**
     * A function for fetching an image, and setting a state accordingly
     *
     * @param url string, the url of the image
     */
    const loadImage = (url: string) => {
        const img = new Image();
        img.src = url;

        img.onload = () => {
            setImageUrl(url);
        };
    };

    // Load the image when the component mounts, and set the name state
    useEffect(() => {
        loadImage(`http://it2810-62.idi.ntnu.no:4040/img/${fungusId}.jpg`);
    }, [fungusId]);

    return (
        <>
            <Tooltip title="Klikk for å åpne fullvisning" arrow>
                <Button onClick={() => setImageDisplayVisible(true)}>
                    <img
                        alt={"Bilde av " + fungusName}
                        src={imageUrl ?? defaultImage}
                        width={isScreenMinimumMedium ? "400px" : "300px"}
                        height="auto"
                        style={{ cursor: "pointer" }}
                    />
                </Button>
            </Tooltip>
            <ImageDisplay
                altText={"Bilde av " + fungusName}
                imageUrl={imageUrl ?? defaultImage}
                displayVisible={imageDisplayVisible}
                setDisplayVisible={setImageDisplayVisible}
            />
        </>
    );
};
