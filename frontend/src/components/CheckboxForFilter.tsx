import { useState } from "react";
import {
  Typography,
  Checkbox,
  FormControlLabel,
  FormLabel,
  FormGroup,
  Drawer,
  IconButton,
  Paper,
  Box,
} from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { useRecoilState } from "recoil";
import { blackOlive } from "../utils/colorPalette";
import { fungiData } from "../utils/fungiData";
import { checkboxState, CheckboxValue } from "../states/checkboxState";

const CheckboxForFilter = () => {
  const [checkboxValues, setCheckboxValues] =
    useRecoilState<CheckboxValue>(checkboxState);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleCheckboxChange = (genus: string) => {
    setCheckboxValues((prevValues) => ({
      ...prevValues,
      [genus]: !prevValues[genus],
    }));
  };

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
  };

  return (
    <>
      <IconButton
        onClick={toggleDrawer}
        sx={{ position: "absolute", left: 0, color: blackOlive }}
      >
        {drawerOpen ? <ArrowBack /> : <FilterAltIcon />}
      </IconButton>
      <Drawer
        elevation={1}
        anchor="left"
        open={drawerOpen}
        onClose={closeDrawer}
        sx={{ flexShrink: 0 }}
        ModalProps={{ BackdropProps: { invisible: true } }}
      >
        <Paper sx={{ width: "250px", background: "white" }}>
          <Box
            sx={{
              position: "fixed",
              pl: 3,
              pt: 15,
            }}
          >
            <Box>
              <FormLabel>
                <Typography
                  variant="h5"
                  sx={{ color: blackOlive }}
                  fontFamily="Times New Roman, serif"
                >
                  Filtrer på slekt
                </Typography>
              </FormLabel>
              <FormGroup sx={{ pl: 2, pt: 1 }}>
                {fungiData
                  .map((fungus) => fungus.classification.genus)
                  .filter((genus, id, self) => self.indexOf(genus) === id)
                  .map((genus) => (
                    <Box key={genus}>
                      <FormControlLabel
                        control={
                          <Checkbox
                            id={`genusCheckbox_${genus}`}
                            checked={checkboxValues[genus] || false}
                            onChange={() => handleCheckboxChange(genus)}
                          />
                        }
                        label={
                          <Typography
                            fontFamily="Times New Roman, serif"
                            sx={{ color: blackOlive }}
                          >
                            {genus}
                          </Typography>
                        }
                      />
                    </Box>
                  ))}
              </FormGroup>
            </Box>
          </Box>
        </Paper>
      </Drawer>
    </>
  );
};

export default CheckboxForFilter;
