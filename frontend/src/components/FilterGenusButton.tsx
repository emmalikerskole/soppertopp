import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import { useRecoilState } from "recoil";
import { checkboxState } from "../states/checkboxState";
import { flame, blackOlive } from "../utils/colorPalette";
import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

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

export default function GenusFilterButton() {
  const [fungiGenus, setFungiGenus] = useState<string[]>([]);
  const [checkboxValues, setCheckboxValues] = useRecoilState(checkboxState);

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
    <Box>
      <FormControl
        variant="filled"
        sx={{
          m: 1,
          width: 200,
          backgroundColor: flame,
          borderRadius: "4px",
          ":hover": { backgroundColor: blackOlive },
        }}
      >
        <InputLabel>
          <Typography variant="body2" color="white">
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
              color="white"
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
    </Box>
  );
}
