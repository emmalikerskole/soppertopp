import { Typography, ListItem, Slider } from "@mui/material";
import { useThemeContext } from "../../hooks/useThemeContext";
import { useRecoilState } from "recoil";
import { selectedBatchSizeState } from "../../states/searchState";
import { useEffect } from "react";

/**
 * A React functional component for a slider setting the batch size for loading fungus species
 *
 * @returns A React functional component
 */
export const BatchSlider = () => {
    const [selectedBatchSize, setSelectedBatchSize] = useRecoilState(
        selectedBatchSizeState
    );
    const { theme } = useThemeContext();

    useEffect(() => {
        localStorage.setItem("selectedBatchSize", String(selectedBatchSize));
    }, [selectedBatchSize]);

    const marks = [
        {
            value: 6,
            label: "6",
        },
        {
            value: 12,
            label: "12",
        },
        {
            value: 18,
            label: "18",
        },
        {
            value: 24,
            label: "24",
        },
        {
            value: 30,
            label: "30",
        },
    ];

    const valuetext = (value: number) => {
        return `${value}`;
    };

    const valueLabelFormat = (value: number) => {
        return `${value}`;
    };

    const handleSelectedBatchSizeChange = (
        _event: Event,
        value: number | number[]
    ) => {
        const newSize = Array.isArray(value) ? value[0] : value;
        setSelectedBatchSize(Number(newSize));
    };

    return (
        <>
            <Typography variant="body2" sx={{ ml: 2, textAlign: "left" }}>
                Antall lastede sopper
            </Typography>
            <ListItem
                key={"SearchReturns"}
                disablePadding
                sx={{ justifyContent: "center", mt: -0.5, mb: 2 }}
            >
                <Slider
                    aria-label="Antall lastede sopper"
                    value={selectedBatchSize}
                    onChange={handleSelectedBatchSizeChange}
                    valueLabelFormat={valueLabelFormat}
                    getAriaValueText={valuetext}
                    step={null}
                    valueLabelDisplay="auto"
                    marks={marks}
                    max={30}
                    min={6}
                    sx={{
                        width: "65%",
                        "& .MuiSlider-thumb": {
                            color: theme.palette.primary.main,
                            width: "15px",
                            height: "15px",
                        },
                        "& .MuiSlider-track": {
                            color: theme.palette.primary.main,
                        },
                        "& .MuiSlider-rail": {
                            color: theme.palette.primary.main,
                        },
                        "& .MuiSlider-active": {
                            color: theme.palette.secondary.main,
                        },
                    }}
                />
            </ListItem>
        </>
    );
};
