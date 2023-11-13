import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import { useRecoilState } from "recoil";
import { checkboxRiskLevelState } from "../states/filterState";
import { flame, blackOlive } from "../utils/colorPalette";
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import FilterAltRoundedIcon from '@mui/icons-material/FilterAltRounded';

const ITEM_HEIGHT = 80;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
    },
  },
};

const names = [
  "EX",
  "EW",
  "CR",
  "EN",
  "VU",
  "NT",
  "LC",
  "DD",
  "NE",
];

export default function FilterButtonRiskLevel() {
  const [fungiRiskLevel, setFungiRiskLevel] = useState<string[]>([]);
  const [checkboxValues, setCheckboxValues] = useRecoilState(checkboxRiskLevelState);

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
      <Select
        displayEmpty
        multiple
        value={fungiRiskLevel}
        onChange={handleChange}
        sx={{
          backgroundColor: flame,
          ":hover": { backgroundColor: blackOlive },
          borderRadius: "",
          pl: 2, height: 35, m: 1,
          typography: { variant: 'body2', color: 'white' },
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
        IconComponent={() => null
        }
        renderValue={(selected) => (
          <Box sx={{ display: "flex", gap: "5px", pt: "2px", mr: "-20px"}}>
          <FilterAltRoundedIcon fontSize= "medium" sx={{ position: "absolute", left: 4, top: 6, color: "white" }} />
          <Typography
            variant="body2" 
            color={"#F0EAD6"}
            >
            Risiko er
          </Typography>
            <Typography
              variant="body2"
              color="white"
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
              >
              {selected.length ? selected.join(" / ") : "Alle"}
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
                color: flame,
                "&.Mui-checked": {
                  color: flame,
                },
              }}
            />
            <Typography variant="body2">{name}</Typography>
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
