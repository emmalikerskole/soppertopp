import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import { useRecoilState } from "recoil";
import { checkboxGenusState } from "../states/filterState";
import { useThemeContext } from "../hooks/useThemeContext";
import { Box, Typography, Tooltip } from "@mui/material";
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

const names = [
  "Slørsopper",
  "Korallsopper",
  "Hettesopper",
  "Kartlaver",
  "Begerlavslekta",
];

export const FilterButtonGenus = () => {
  const [fungiGenus, setFungiGenus] = useState<string[]>([]);
  const [checkboxValues, setCheckboxValues] =
    useRecoilState(checkboxGenusState);
  const { theme } = useThemeContext();
  const { isScreenMinimumMedium, isScreenMinimumSmall } =
    useScreenBreakPoints();

  useEffect(() => {
    const listOfFungiNames: string[] = names.filter(
      (name) => checkboxValues[name],
    );
    setFungiGenus(listOfFungiNames);
  }, [checkboxValues]);

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event;

    // Update the Recoil state when a genus is selected/deselected
    setCheckboxValues((prevValues) => {
      const updatedValues = { ...prevValues };
      names.forEach((genus) => {
        updatedValues[genus] = value.includes(genus);
      });
      return updatedValues;
    });
  };

  return (
    <FormControl
      sx={{
        "&:hover": {
          "& .MuiTypography-root": {
            color: "white", // Change text color to white on button hover
          },
        }
      }}
    >
      <Tooltip title="Velg soppslekter som vises" placement="top" arrow>
        <Select
          displayEmpty
          multiple
          value={fungiGenus}
          onChange={handleChange}
          sx={{
            backgroundColor: theme.palette.primary.main, 
            ":hover": { backgroundColor: theme.palette.secondary.main },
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
                maxWidth: "30vw",

              }}
            >
              <FilterAltRoundedIcon
                fontSize="medium"
                sx={{ 
                  position: "absolute", 
                  left: 3, 
                  top: 6, 
                  color: "black",
                  "&:hover": {
                    color: "white",
                    "& .MuiTypography-root": {
                      color: "white"
                    }
                  }
                }}
              />
              {isScreenMinimumMedium && (
                <Typography variant="body2" color={"#F0EAD6"}>
                  Slekt er
                </Typography>
              )}
              <Typography
                variant="body2"
                color="black"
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
                checked={fungiGenus.includes(name)}
                sx={{
                  color: "primary",
                  "&.Mui-checked": {
                    color: theme.palette.primary.main,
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
