import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useRecoilState } from "recoil";
import { sortState } from "../states/sortState";
import { flame, blackOlive } from "../utils/colorPalette";
import { InputLabel, Typography } from "@mui/material";

export default function SortButton() {
  const [sort, setSort] = useRecoilState(sortState); // Use Recoil state

  const handleChange = (event: SelectChangeEvent) => {
    setSort(event.target.value);
  };

  return (
    <div>
      <FormControl
        variant= "filled"
        sx={{
          m: 1,
          minWidth: 120,
          backgroundColor: flame,
          borderRadius: '4px',
          ':hover': { backgroundColor: blackOlive },
        }}
      >
        <InputLabel>
          <Typography variant='body2' color={'white'}>Sortering</Typography>
        </InputLabel>
        <Select
          disableUnderline
          value={sort}
          onChange={handleChange}
          inputProps={{ "aria-label": "Without label" }}
          sx={{
            typography: { variant: 'body2', color: 'white' },
          }}
        >
          <MenuItem value="">
            <Typography variant="body2"><em>Ingen</em></Typography>
          </MenuItem>
          <MenuItem value="1">
            <Typography variant='body2'>Navn A-Å</Typography>
          </MenuItem>
          <MenuItem value="2">
            <Typography variant='body2'>Navn Å-A</Typography>
          </MenuItem>
          <MenuItem value="3">
            <Typography variant='body2'>Latin A-Å</Typography>
          </MenuItem>
          <MenuItem value="4">
            <Typography variant='body2'>Latin Å-A</Typography>
          </MenuItem>
          <MenuItem value="5">
            <Typography variant='body2'>Høy risiko</Typography>
          </MenuItem>
          <MenuItem value="6">
            <Typography variant='body2'>Lav risiko</Typography>
          </MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
