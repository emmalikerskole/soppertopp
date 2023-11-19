import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import { useRecoilState } from "recoil";
import { checkboxGenusState } from "../states/filterState";
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useThemeContext } from "../hooks/useThemeContext";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 200,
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

export const FilterButton = () => {
  const [fungiGenus, setFungiGenus] = useState<string[]>([]);
  const [checkboxValues, setCheckboxValues] =
    useRecoilState(checkboxGenusState);
  const { theme } = useThemeContext();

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
    <Box
      sx={{
        "&:hover": {
          color: "#edeae4",
          "& .MuiTypography-root": {
            color: "#edeae4",
          }
        }
      }}
    >
      <FormControl
        variant="filled"
        sx={{
          m: 1,
          width: 200,
          backgroundColor: theme.palette.primary.main,
          borderRadius: "4px",
          ":hover": { 
            backgroundColor: theme.palette.secondary.main,
          },
        }}
      >
        <InputLabel>
          <Typography 
            variant="body2" 
            color = {theme.palette.text.tertiary}
            >
           Filtrer på slekt
          </Typography>
        </InputLabel>
        <Select
          disableUnderline
          multiple
          value={fungiGenus}
          onChange={handleChange}
          renderValue={(selected) => (
            <Typography
              variant="body2"
              color="black"
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {selected.join(", ")}
            </Typography>
          )}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem key={name} value={name}>
              <Checkbox
                checked={fungiGenus.includes(name)}
                color="primary"
                sx={{
                  "&.Mui-checked": {
                    color: theme.palette.primary.main,
                  },
                }}
              />
              <Typography variant="body2">{name}</Typography>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
