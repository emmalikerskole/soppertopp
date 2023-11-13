import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useRecoilState } from "recoil";
import { selectedSortState } from "../states/sortState";
import { flame, blackOlive } from "../utils/colorPalette";
import { Box, Typography } from "@mui/material";
import ArrowDropDownRoundedIcon from '@mui/icons-material/ArrowDropDownRounded';
import ArrowDropUpRoundedIcon from '@mui/icons-material/ArrowDropUpRounded';

export default function SortButton() {
  const [selectedSort, setSelectedSort] = useRecoilState(selectedSortState); 

  const handleChange = (event: SelectChangeEvent) => {
    setSelectedSort(event.target.value);
  };

  return (
    <FormControl >
      <Select
        value={selectedSort}
        onChange={handleChange}
        displayEmpty
        defaultValue=""
        inputProps={{ "aria-label": "Without label" }}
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
        IconComponent={() => null}
        renderValue={(selected) => (
          <Box sx={{ display: "flex", gap: "5px", pt: "2px", mr: "-20px"}}>
            <ArrowDropDownRoundedIcon fontSize= "large" sx={{ position: "absolute", left: -2, bottom: -4, color: "white" }}/>
            <ArrowDropUpRoundedIcon fontSize= "large" sx={{ position: "absolute", left: -2, top: -4, color: "white" }}/>
            <Typography
              variant="body2"
              color="#F0EAD6"
              >
              Sorter på
            </Typography>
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
          <Typography><em>Standard</em></Typography>
        </MenuItem>
        <MenuItem value="Navn A-Å">
          <Typography variant='body2'>Navn A-Å</Typography>
        </MenuItem>
        <MenuItem value="Navn Å-A">
          <Typography variant='body2'>Navn Å-A</Typography>
        </MenuItem>
        <MenuItem value="Latin A-Å">
          <Typography variant='body2'>Latin A-Å</Typography>
        </MenuItem>
        <MenuItem value="Latin Å-A">
          <Typography variant='body2'>Latin Å-A</Typography>
        </MenuItem>
        <MenuItem value="Høy risiko">
          <Typography variant='body2'>Høy risiko</Typography>
        </MenuItem>
        <MenuItem value="Lav risiko">
          <Typography variant='body2'>Lav risiko</Typography>
        </MenuItem>
      </Select>
    </FormControl>
  );
}
