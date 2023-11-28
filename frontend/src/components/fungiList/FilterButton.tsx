import { useEffect, useState } from "react";
import { useRecoilState } from "recoil";
import {
    Box,
    Checkbox,
    FormControl,
    FormControlLabel,
    InputLabel,
    MenuItem,
    Select,
    SelectChangeEvent,
    Tooltip,
    Typography,
} from "@mui/material";
import FilterAltRoundedIcon from "@mui/icons-material/FilterAltRounded";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints.ts";
import { useThemeContext } from "../../hooks/useThemeContext.ts";
import { FilterOptionKeys, filterVariants } from "../../utils/filterOptions.ts";

interface Props {
    variant: FilterOptionKeys;
}

const ITEM_HEIGHT = 80;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
    PaperProps: {
        style: {
            maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        },
    },
};

/**
 * A React functional component for a filter button, enabling filtering of seaches
 *
 * @param variant The filter button variant. Variants can be seen in filterOptions.ts
 * @returns A React funtional component
 */
export const FilterButton = ({ variant }: Props) => {
    const filterUtils = filterVariants[variant];
    const options = filterUtils.options;
    const [selectionValues, setSelectionValues] = useState<string[]>([]);
    const [checkboxValues, setCheckboxValues] = useRecoilState(
        filterUtils.checkboxState
    );
    const { theme, mode } = useThemeContext();
    const { isScreenMinimumMedium, isScreenMinimumSmall } =
        useScreenBreakPoints();

    /**
     * Sets selected values based on the checkbox state
     */
    useEffect(() => {
        const listOfSelected: string[] = options.filter(
            (option) => checkboxValues[option]
        );
        setSelectionValues(listOfSelected);
    }, [checkboxValues, options]);

    /**
     * Handles a change in filter selection
     */
    const handleChange = (event: SelectChangeEvent<string[]>) => {
        const {
            target: { value },
        } = event;

        setCheckboxValues((prevValues) => {
            const updatedValues = { ...prevValues };
            options.forEach((option) => {
                updatedValues[option] = value.includes(option);
            });
            return updatedValues;
        });
    };

    return (
        <FormControl>
            <InputLabel
                htmlFor={variant + "-select"}
                id={variant + "-select-label"}
                sx={{ visibility: "hidden" }}
            >
                Velg {filterUtils.name.toLowerCase()} filter
            </InputLabel>
            <Tooltip title={filterUtils.tooltip} placement="top" arrow>
                <Select
                    labelId={variant + "-select-label"}
                    inputProps={{ id: variant + "-select" }}
                    displayEmpty
                    multiple
                    label={"Velg " + filterUtils.name.toLowerCase() + "filter"}
                    value={selectionValues}
                    onChange={handleChange}
                    sx={{
                        backgroundColor: theme.palette.primary.main,
                        ":hover": {
                            backgroundColor: theme.palette.secondary.main,
                        },
                        "&.Mui-focused": {
                            backgroundColor:
                                mode === "light"
                                    ? theme.palette.primary.dark
                                    : theme.palette.primary.light,
                        },
                        borderRadius: "",
                        pl: 2,
                        height: 35,
                        m: 1,
                        typography: { variant: "body2", color: "white" },
                        boxShadow: "none",
                        ".MuiOutlinedInput-notchedOutline": { border: 0 },
                        "&.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
                            {
                                border: 0,
                            },
                        "&.MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                            {
                                border: 0,
                            },
                    }}
                    IconComponent={() => null}
                    renderValue={(selected) => (
                        <Box
                            sx={{
                                display: "flex",
                                gap: "5px",
                                pt: "2px",
                                ml: "-2px",
                                mr: "-20px",
                                maxWidth: "30vw",
                            }}
                        >
                            <FilterAltRoundedIcon
                                fontSize="medium"
                                sx={{
                                    position: "absolute",
                                    left: 3,
                                    top: 6,
                                    color: "white",
                                }}
                            />
                            {isScreenMinimumMedium && (
                                <Typography variant="body2" color="#FFF6D7">
                                    {filterUtils.name} er
                                </Typography>
                            )}
                            <Typography
                                variant="body2"
                                color="white"
                                sx={{
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                }}
                            >
                                {!isScreenMinimumSmall
                                    ? selected.length
                                        ? selected[0] +
                                          (selected.length > 1 ? "..." : "")
                                        : "Alle"
                                    : selected.length
                                    ? selected.join(" / ")
                                    : "Alle"}
                            </Typography>
                        </Box>
                    )}
                    MenuProps={MenuProps}
                >
                    {options.map((option) => (
                        <MenuItem key={option} value={option}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={selectionValues.includes(
                                            option
                                        )}
                                        sx={{
                                            color: "primary",
                                            "&.Mui-checked": {
                                                color:
                                                    mode === "light"
                                                        ? theme.palette.primary
                                                              .main
                                                        : theme.palette.primary
                                                              .light,
                                            },
                                        }}
                                    />
                                }
                                labelPlacement="end"
                                label={
                                    <Typography variant="body2">
                                        {option}
                                    </Typography>
                                }
                            />
                        </MenuItem>
                    ))}
                </Select>
            </Tooltip>
        </FormControl>
    );
};
