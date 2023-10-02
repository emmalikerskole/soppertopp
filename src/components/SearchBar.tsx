import { Box, TextField, styled } from "@mui/material";
import { flame } from "../utils/colorPalette";
import { CustomButton } from "./CustomButton";
import { useRecoilState } from "recoil";
import { searchBarState } from "../states/searchState";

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

  const handleSearchInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setSearchBarValue(event.target.value);
  };

  return (
    <Box
      sx={{
        display: "flex",
      }}
    >
      <StyledTextField
        label="Søk etter sopp"
        type="search"
        variant="filled"
        fullWidth
        onChange={handleSearchInputChange}
        value={searchBarValue}
      />
      <CustomButton
        label={searchBarValue.length === 0 ? "Se alle" : "Søk"}
        onClick={function (): void {
          throw new Error("Function not implemented."); // TODO: Implement button onClick when result page is ready
        }}
      />
    </Box>
  );
};
