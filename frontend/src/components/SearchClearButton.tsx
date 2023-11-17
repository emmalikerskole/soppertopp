import {
  IconButton,
  Tooltip,
} from "@mui/material";
import { useSetRecoilState } from "recoil";
import { selectedSearchState } from "../states/searchState";
import { checkboxGenusState, checkboxRiskLevelState } from "../states/filterState";
import { selectedSortState } from "../states/sortState";
import { useThemeContext } from "../hooks/useThemeContext";
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';


export default function SearchClearButton() {
  const setSelectedSearch = useSetRecoilState(selectedSearchState);
  const setCheckboxGenus = useSetRecoilState(checkboxGenusState);
  const setCheckboxRiskLevel = useSetRecoilState(checkboxRiskLevelState);
  const setSelectedSort = useSetRecoilState(selectedSortState);

  const { theme } = useThemeContext();

  function resetSearchParameters() {
    setSelectedSearch("");
    setCheckboxGenus({});
    setCheckboxRiskLevel({});
    setSelectedSort("");
  }

  return (
    <Tooltip 
    arrow
    title= "Fjern alle søkeparametere">
      <IconButton
        onClick={resetSearchParameters}
        sx={{
          height: "35px",
          width: "35px",
          mx: "10px",
          zIndex: 1,
          backgroundColor: theme.palette.primary.main,
          ":hover": {
          backgroundColor: theme.palette.secondary.main,

          },
        }}
        >
        <ClearRoundedIcon fontSize="medium" sx={{ color: "white" }} />
      </IconButton>
    </Tooltip>
  );
}
