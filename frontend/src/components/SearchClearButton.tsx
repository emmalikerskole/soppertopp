import {
  IconButton,
  Tooltip,
} from "@mui/material";
import { blackOlive, flame } from "../utils/colorPalette";
import { useSetRecoilState } from "recoil";
import { selectedSearchState } from "../states/searchState";
import { checkboxGenusState, checkboxRiskLevelState } from "../states/filterState";
import { selectedSortState } from "../states/sortState";
import ClearRoundedIcon from '@mui/icons-material/ClearRounded';


export default function SearchClearButton() {
  const setSelectedSearch = useSetRecoilState(selectedSearchState);
  const setCheckboxGenus = useSetRecoilState(checkboxGenusState);
  const setCheckboxRiskLevel = useSetRecoilState(checkboxRiskLevelState);
  const setSelectedSort = useSetRecoilState(selectedSortState);

  function clearSearchParameters() {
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
        onClick={clearSearchParameters}
        sx={{
          height: "35px",
          width: "35px",
          mx: "10px",
          zIndex: 1,
          backgroundColor: flame,
          ":hover": {
          backgroundColor: blackOlive,

          },
        }}
        >
        <ClearRoundedIcon fontSize="medium" sx={{ color: "white" }} />
      </IconButton>
    </Tooltip>
  );
}
