import { Typography, Checkbox, FormControlLabel } from '@mui/material';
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
        <Typography variant="h5" sx={{ color: blackOlive }} fontFamily="Times New Roman, serif">
          <label>Genus</label>
        </Typography>
        {fungiData
          .map((fungus) => fungus.classification.genus)
          .filter((genus, id, self) => self.indexOf(genus) === id)
          .map((genus) => (
            <div key={genus}>
              <FormControlLabel
                control={
                  <Checkbox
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
      </div>
    </div>
  );
};

export default FilterCheckbox;
