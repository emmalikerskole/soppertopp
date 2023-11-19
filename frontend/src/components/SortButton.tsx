import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useRecoilState } from "recoil";
import { selectedSortState } from "../states/sortState";
import { Box, Tooltip, Typography } from "@mui/material";
import ArrowDropDownRoundedIcon from "@mui/icons-material/ArrowDropDownRounded";
import ArrowDropUpRoundedIcon from "@mui/icons-material/ArrowDropUpRounded";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import { useThemeContext } from "../hooks/useThemeContext";

export default function SortButton() {
  const [selectedSort, setSelectedSort] = useRecoilState(selectedSortState);
  const { isScreenMinimumMedium } = useScreenBreakPoints();
  const { theme } = useThemeContext();

  const handleChange = (event: SelectChangeEvent) => {
    setSelectedSort(event.target.value);
  };

  return (
    <FormControl
      sx={{
        "&:hover": {
          color: "white",
          "& .MuiTypography-root": {
            color: "white"
          }
        }
      }}>
      <Tooltip title="Velg hvordan soppene sorteres" placement="top" arrow>
        <Select
          value={selectedSort}
          onChange={handleChange}
          displayEmpty
          defaultValue=""
          inputProps={{ "aria-label": "Without label" }}
          sx={{
            backgroundColor: theme.palette.primary.main,
            ":hover": { backgroundColor: theme.palette.secondary.main },
            borderRadius: "",
            pl: 2,
            height: 35,
            m: 1,
            typography: { variant: "body2", color: theme.palette.text.primary },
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
                  color: "black",
                }}
              />
              <ArrowDropUpRoundedIcon
                fontSize="large"
                sx={{ 
                  position: "absolute", 
                  left: -3, 
                  top: -4, 
                  color: "black",
                }}
              />
              {isScreenMinimumMedium && (
                <Typography variant="body2" color="#F0EAD6">
                  Sorter på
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
          <MenuItem value="Risiko A-Å">
            <Typography variant="body2">Risiko A-Å</Typography>
          </MenuItem>
          <MenuItem value="Risiko Å-A">
            <Typography variant="body2">Risiko Å-A</Typography>
          </MenuItem>
        </Select>
      </Tooltip>
    </FormControl>
  );
}
