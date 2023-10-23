import {
  Box,
  IconButton,
  InputAdornment,
  TextField,
  styled,
} from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import { flame } from "../utils/colorPalette";
import { CustomButton } from "./CustomButton";
import { useRecoilState, useSetRecoilState } from "recoil";
import { searchBarState } from "../states/searchState";
import { useNavigate } from "react-router-dom";
import { fungiListState, visibleCardsState } from "../states/fungiListState";
import { fungiData } from "../utils/fungiData";

const StyledTextField = styled(TextField)({
  "& label.Mui-focused": {
    color: flame,
  },
});

/**
 * A defined React functional component for the searchbar of the mushroom website
 *
 * Uses a Recoil state to save its value.
 *
 * @returns A styled React functional component for a searchbar and a button
 */
export const SearchBar = () => {
  const [searchBarValue, setSearchBarValue] = useRecoilState(searchBarState);
  const setFungiListState = useSetRecoilState(fungiListState);
  const navigate = useNavigate();
  const setVisibleCars = useSetRecoilState(visibleCardsState);

  const handleSearchInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchBarValue(event.target.value);
  };

  /**
   * Handles search based on the key word given in the search bar. Filters all fungi based on
   * matches on Norwegian names and Latin names.
   *
   * The current implementation is TEMPORARY, and will be modified to use HTTP requests to a
   * database.
   */
  const searchByKeyWord = (keyWord?: string) => {
    navigate("/searchresults");
    setVisibleCars(24);
    const keyWordToUse = keyWord === "" ? keyWord : searchBarValue;
    if (searchBarValue.length > 0) {
      const newList = fungiData.filter(
        (fungi) =>
          fungi.name.toLowerCase().includes(keyWordToUse.toLowerCase()) ||
          fungi.latinName.toLowerCase().includes(keyWordToUse.toLowerCase()),
      );
      setFungiListState(newList);
    } else {
      setFungiListState(fungiData);
    }
    window.scrollTo({ top: 0 });
  };

  const handleSearchBarKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Enter") {
      searchByKeyWord();
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
      }}
    >
      <StyledTextField
        label="Søk etter sopp"
        type="text"
        variant="filled"
        fullWidth
        onChange={handleSearchInputChange}
        value={searchBarValue}
        onKeyDown={handleSearchBarKeyDown}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end" sx={{
              position: "absolute", right: "3px",
            }}>
              {searchBarValue && (
                <IconButton
                  onClick={() => {
                    setSearchBarValue("");
                  }}
                >
                  <ClearIcon />
                </IconButton>
              )}
            </InputAdornment>
          ),
        }}
      />
      <CustomButton
        label={searchBarValue.length === 0 ? "Se alle" : "Søk"}
        onClick={() => {
          searchByKeyWord();
        }}
        sx={{
          px: "20px",
          ml: "10px",
        }}
      />
    </Box>
  );
};
