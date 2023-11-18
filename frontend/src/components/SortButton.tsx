import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useRecoilState } from "recoil";
import { sortState } from "../states/sortState";
import { Box, InputLabel, Typography } from "@mui/material";
import { useThemeContext } from "../hooks/useThemeContext";

export const SortButton = () => {
  const [sort, setSort] = useRecoilState(sortState);
  const { theme } = useThemeContext();

  const handleChange = (event: SelectChangeEvent) => {
    setSort(event.target.value);
  };

  return (
    <Box
    sx={{
      "&:hover": {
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
          minWidth: 120,
          backgroundColor: theme.palette.primary.main,
          borderRadius: "4px",
          "&:hover": { 
            backgroundColor: theme.palette.secondary.main
          },
        }}
      >
        <InputLabel>
          <Typography 
            variant="body2" 
            color={theme.palette.text.tertiary}
            >
            Sortering
          </Typography>
        </InputLabel>
        <Select
          disableUnderline
          value={sort}
          onChange={handleChange}
          inputProps={{ "aria-label": "Without label" }}
          sx={{
            typography: { variant: "body2", color: theme.palette.text.tertiary },
          }}
        >
          <MenuItem value="">
            <Typography variant="body2">
              <em>Ingen</em>
            </Typography>
          </MenuItem>
          <MenuItem value="1">
            <Typography variant="body2">Navn A-Å</Typography>
          </MenuItem>
          <MenuItem value="2">
            <Typography variant="body2">Navn Å-A</Typography>
          </MenuItem>
          <MenuItem value="3">
            <Typography variant="body2">Latin A-Å</Typography>
          </MenuItem>
          <MenuItem value="4">
            <Typography variant="body2">Latin Å-A</Typography>
          </MenuItem>
          <MenuItem value="5">
            <Typography variant="body2">Høy risiko</Typography>
          </MenuItem>
          <MenuItem value="6">
            <Typography variant="body2">Lav risiko</Typography>
          </MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};
