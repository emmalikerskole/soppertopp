import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useRecoilState } from "recoil";
import { sortState } from "../states/sortState";
import { flame } from "../utils/colorPalette";
import { Typography } from "@mui/material";


export default function SortButton() {
  const [sort, setSort] = useRecoilState(sortState); // Use Recoil state

  const handleChange = (event: SelectChangeEvent) => {
    setSort(event.target.value);
  };

  return (
    <div>
      <FormControl sx={{ m: 1,
                         minWidth: 120,
                         backgroundColor: flame,
                         borderRadius: '4px',
                         '.MuiOutlinedInput-notchedOutline': { border: 0, },
                        }}>
        <Select
          value={sort}
          onChange={handleChange}
          displayEmpty
          inputProps={{ "aria-label": "Without label" }}
          sx={{typography:{variant:'body2', color:'white'}}}
        >
          <MenuItem value="">
            <Typography variant="body2"><em>Ingen</em></Typography>
          </MenuItem>
          <MenuItem value="1">
            <Typography variant='body2'>A-Å</Typography>
          </MenuItem>
          <MenuItem value="2">
            <Typography variant='body2'>Å-A</Typography>
          </MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
