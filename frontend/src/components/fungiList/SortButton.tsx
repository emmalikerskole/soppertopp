import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useRecoilState } from "recoil";
import { selectedSortState } from "../../states/sortState";
import { Box, InputLabel, Tooltip, Typography } from "@mui/material";
import ArrowDropDownRoundedIcon from "@mui/icons-material/ArrowDropDownRounded";
import ArrowDropUpRoundedIcon from "@mui/icons-material/ArrowDropUpRounded";
import { useScreenBreakPoints } from "../../hooks/useScreenBreakPoints";
import { useThemeContext } from "../../hooks/useThemeContext";

/**
 * A React functional component for handling sorting of search results of fungi.
 *
 * @returns A React functional component
 */
export const SortButton = () => {
    const [selectedSort, setSelectedSort] = useRecoilState(selectedSortState);
    const { isScreenMinimumMedium } = useScreenBreakPoints();
    const { theme, mode } = useThemeContext();

    const handleChange = (event: SelectChangeEvent) => {
        setSelectedSort(event.target.value);
    };

    return (
        <FormControl>
            <InputLabel
                htmlFor={"sort-select"}
                id={"sort-select-label"}
                sx={{ visibility: "hidden" }}
            >
                Velg sortering
            </InputLabel>
            <Tooltip
                title="Velg hvordan soppene sorteres"
                placement="top"
                arrow
            >
                <Select
                    value={selectedSort}
                    onChange={handleChange}
                    displayEmpty
                    defaultValue=""
                    labelId={"sort-select-label"}
                    inputProps={{ id: "sort-select" }}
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
                                ml: "-4px",
                                mr: "-20px",
                                maxWidth: "30vw",
                                minWidth: "55px",
                            }}
                        >
                            <ArrowDropDownRoundedIcon
                                fontSize="large"
                                sx={{
                                    position: "absolute",
                                    left: -3,
                                    bottom: -4,
                                    color: "white",
                                }}
                            />
                            <ArrowDropUpRoundedIcon
                                fontSize="large"
                                sx={{
                                    position: "absolute",
                                    left: -3,
                                    top: -4,
                                    color: "white",
                                }}
                            />
                            {isScreenMinimumMedium && (
                                <Typography variant="body2" color="#FFF6D7">
                                    Sorter på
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
                                {selected || "Standard"}
                            </Typography>
                        </Box>
                    )}
                >
                    <MenuItem value="">
                        <Typography>
                            <em>Standard</em>
                        </Typography>
                    </MenuItem>
                    <MenuItem value="Navn A-Å">
                        <Typography variant="body2">Navn A-Å</Typography>
                    </MenuItem>
                    <MenuItem value="Navn Å-A">
                        <Typography variant="body2">Navn Å-A</Typography>
                    </MenuItem>
                    <MenuItem value="Latin A-Å">
                        <Typography variant="body2">Latin A-Å</Typography>
                    </MenuItem>
                    <MenuItem value="Latin Å-A">
                        <Typography variant="body2">Latin Å-A</Typography>
                    </MenuItem>
                    <MenuItem value="Risiko Høy">
                        <Typography variant="body2">Risiko Høy</Typography>
                    </MenuItem>
                    <MenuItem value="Risiko Lav">
                        <Typography variant="body2">Risiko Lav</Typography>
                    </MenuItem>
                </Select>
            </Tooltip>
        </FormControl>
    );
};
