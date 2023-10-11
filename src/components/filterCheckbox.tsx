import { Typography, Checkbox, FormControlLabel, FormLabel, FormGroup } from '@mui/material';
import { useRecoilState } from 'recoil';
import { blackOlive } from '../utils/colorPalette';
import { fungiData } from '../utils/fungiData';
import { checkboxState, CheckboxValue } from '../states/checkboxState';
import './FilterCheckBox.css';

const FilterCheckbox = () => {
  const [checkboxValues, setCheckboxValues] = useRecoilState<CheckboxValue>(checkboxState);

  const handleCheckboxChange = (genus: string) => {
    setCheckboxValues((prevValues) => ({
      ...prevValues,
      [genus]: !prevValues[genus],
    }));
  };

  return (
    <div className='sidebar'>
      <div>
        <FormLabel component="filter">
          <Typography variant="h5" sx={{ color: blackOlive }} fontFamily="Times New Roman, serif">
            Genus
          </Typography>
        </FormLabel>
        <FormGroup>
        {fungiData
          .map((fungus) => fungus.classification.genus)
          .filter((genus, id, self) => self.indexOf(genus) === id)
          .map((genus) => (
            <div key={genus}>
              <FormControlLabel
                control={
                  <Checkbox
                  id={`genusCheckbox_${genus}`} 
                  checked={checkboxValues[genus] || false}
                  onChange={() => handleCheckboxChange(genus)}
                  />
                }
                label={
                  <Typography fontFamily="Times New Roman, serif" sx={{ color: blackOlive }}>
                    {genus}
                  </Typography>
                }
                />
            </div>
          ))}
        </FormGroup>
      </div>
    </div>
  );
};

export default FilterCheckbox;
