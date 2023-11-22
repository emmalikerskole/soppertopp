import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import { useRecoilState } from "recoil";
import { checkboxRiskLevelState } from "../states/filterState";
import { useThemeContext } from "../hooks/useThemeContext";
import { Box, Tooltip, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import FilterAltRoundedIcon from "@mui/icons-material/FilterAltRounded";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints.ts";

const ITEM_HEIGHT = 80;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
    },
  },
};

const names = ["EX", "EW", "CR", "EN", "VU", "NT", "LC", "DD", "NE"];

export const FilterButtonRiskLevel = () => {
  const [fungiRiskLevel, setFungiRiskLevel] = useState<string[]>([]);
  const [checkboxValues, setCheckboxValues] = useRecoilState(
    checkboxRiskLevelState,
  );
  const { theme, mode } = useThemeContext();
  const { isScreenMinimumMedium, isScreenMinimumSmall } =
    useScreenBreakPoints();

  useEffect(() => {
    const listOfFungiNames: string[] = names.filter(
      (name) => checkboxValues[name],
    );
    setFungiRiskLevel(listOfFungiNames);
  }, [checkboxValues]);

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event;

    // Update the Recoil state when a riskLevel is selected/deselected
    setCheckboxValues((prevValues) => {
      const updatedValues = { ...prevValues };
      names.forEach((riskLevel) => {
        updatedValues[riskLevel] = value.includes(riskLevel);
      });
      return updatedValues;
    });
  };

  return (
    <FormControl>
      <Tooltip title="Velg risikovurderinger som vises" placement="top" arrow>
        <Select
          displayEmpty
          multiple
          value={fungiRiskLevel}
          onChange={handleChange}
          sx={{
            backgroundColor: theme.palette.primary.main,
            ":hover": { backgroundColor: theme.palette.secondary.main },
            "&.Mui-focused": {
              backgroundColor: mode === "light"
              ? theme.palette.primary.dark
              : theme.palette.primary.light
            },
            borderRadius: "",
            pl: 2,
            height: 35,
            m: 1,
            typography: { variant: "body2", color: "white" },
            boxShadow: "none",
            ".MuiOutlinedInput-notchedOutline": { border: 0 },
            "&.MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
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
                maxWidth: "15vw",
                minWidth: "25px",
              }}
            >
              <FilterAltRoundedIcon
                fontSize="medium"
                sx={{
                  position: "absolute",
                  left: 3,
                  top: 6,
                  flexShrink: "0",
                  color: "white",
                }}
              />
              {isScreenMinimumMedium && (
                <Typography variant="body2" color={"#F0EAD6"}>
                  Risiko er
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
                    ? selected[0] + (selected.length > 1 ? "..." : "")
                    : "Alle"
                  : selected.length
                  ? selected.join(" / ")
                  : "Alle"}
              </Typography>
            </Box>
          )}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem key={name} value={name}>
              <Checkbox
                checked={fungiRiskLevel.includes(name)}
                sx={{
                  color: "primary",
                  "&.Mui-checked": {
                    color: mode === "light"
                    ? theme.palette.primary.main
                    : theme.palette.primary.light
                  },
                }}
              />
              <Typography variant="body2">{name}</Typography>
            </MenuItem>
          ))}
        </Select>
      </Tooltip>
    </FormControl>
  );
};
