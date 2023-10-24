import {
  Box,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { flame } from "../utils/colorPalette";
import { useRecoilState } from "recoil";
import {
  observerNameInputState,
  countyInputState,
  descriptionInputState,
  observationDateInputState,
  imageInputState,
} from "../states/observationInputState";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { Dayjs } from "dayjs";
import { useScreenBreakPoints } from "../hooks/useScreenBreakPoints";
import ClearIcon from "@mui/icons-material/Clear";
import { norwegianCounties } from "../utils/conties";

const StyledTextField = styled(TextField)({
  "& label.Mui-focused": {
    color: flame,
  },
});

const shouldDisableDate = (date: Dayjs) => {
  const today = new Date();
  return date.isAfter(today, "day");
};

/**
 * A React functional component for the input fields for adding a new observation. Contains fileds
 * for date, conty, obsever name, description and image (not required).
 *
 * @returns A React functional component for input fields for an observation
 */
export const NewObservationInputFields = () => {
  const [observationDateInput, setObservationDateInput] = useRecoilState(
    observationDateInputState,
  );
  const [observerNameInput, setObserverNameInput] = useRecoilState(
    observerNameInputState,
  );
  const [countyInput, setCountyInput] = useRecoilState(countyInputState);
  const [descriptionInput, setDescriptionInput] = useRecoilState(
    descriptionInputState,
  );
  const [imageFile, setImageFile] = useRecoilState(imageInputState);
  const { isScreenMinimumSmall } = useScreenBreakPoints();

  /**
   * Sets the image input file to null and removes it from the input element
   */
  const handleRemoveImage = () => {
    setImageFile(null);
    const fileInput = document.getElementById(
      "imageInputElement",
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  /** Updates the image input state when a new image is uploaded */
  const handleImageFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setImageFile(selectedFile);
    }
  };

  /** Updates the observer name input state on input change */
  const handleObserverNameInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setObserverNameInput(event.target.value);
  };

  /** Updates the county input state on input change */
  const handleCountyInputChange = (event: SelectChangeEvent<string>) => {
    setCountyInput(event.target.value);
  };

  /** Updates the description input state on input change */
  const handleDescriptionInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    setDescriptionInput(event.target.value);
  };

  return (
    <Box>
      <Typography variant="body2" sx={{ mb: 2 }}>
        Velg dato observasjonen ble gjort:
      </Typography>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          value={observationDateInput}
          onChange={(newValue) => {
            setObservationDateInput(newValue);
          }}
          shouldDisableDate={shouldDisableDate}
          format="DD/MM/YYYY"
        />
      </LocalizationProvider>
      <FormControl fullWidth sx={{ mt: 4, mb: 2 }}>
        <InputLabel>Fylke</InputLabel>
        <Select
          labelId="fylkeSelectLabel"
          label="fylkeSelect"
          value={countyInput}
          onChange={handleCountyInputChange}
        >
          {norwegianCounties.map((county) => (
            <MenuItem key={county + "-option"} value={county}>
              {county}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <StyledTextField
        autoFocus
        margin="dense"
        id="navn"
        label="Ditt navn"
        type="text"
        fullWidth
        variant="standard"
        value={observerNameInput}
        onChange={handleObserverNameInputChange}
      />
      <StyledTextField
        multiline
        margin="dense"
        id="beskrivelse"
        label="Beskrivelse"
        type="text"
        fullWidth
        variant="standard"
        value={descriptionInput}
        onChange={handleDescriptionInputChange}
      />
      <Box sx={{ mt: 3 }}>
        <Typography variant="body2" sx={{ mb: 1 }}>
          Last opp et .jpg bilde (valgfritt)
        </Typography>
        <Box
          sx={
            isScreenMinimumSmall
              ? { display: "flex", justifyContent: "space-between" }
              : {}
          }
        >
          <Box sx={{ mt: 1 }}>
            <input
              id="imageInputElement"
              type="file"
              accept=".jpg"
              onChange={handleImageFileChange}
            />
          </Box>
          {imageFile && (
            <IconButton onClick={handleRemoveImage}>
              <ClearIcon />
            </IconButton>
          )}
        </Box>
      </Box>
    </Box>
  );
};
