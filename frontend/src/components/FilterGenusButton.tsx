import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Checkbox from '@mui/material/Checkbox';
import { useRecoilState } from 'recoil';
import { checkboxState } from '../states/checkboxState';
import { flame, blackOlive } from '../utils/colorPalette';
import { Typography } from '@mui/material';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 200,
    },
  },
};

const names = [
  'Slørsopper',
  'Korallsopper',
  'Hettesopper',
  'Kartlaver',
  'Begerlavslekta'
];

export default function GenusFilterButton() {
  const [fungiGenus, setFungiGenus] = React.useState<string[]>([]);
  const [, setCheckboxValues] = useRecoilState(checkboxState);

  const handleChange = (event: SelectChangeEvent<string[]>) => {
    const {
      target: { value },
    } = event;

    setFungiGenus((typeof value === 'string' ? [value] : value) as string[]);

    // Update the Recoil state when a genus is selected/deselected
    setCheckboxValues((prevValues) => {
      const updatedValues = { ...prevValues };
      names.forEach((genus) => {
        updatedValues[genus] = value.includes(genus);
      });
      return updatedValues;
    });
  }

  return (
    <div>
      <FormControl
        variant="filled"
        sx={{
          m: 1,
          width: 200,
          backgroundColor: flame,
          borderRadius: '4px',
          ':hover': { backgroundColor: blackOlive },
        }}
      >
        <InputLabel>
          <Typography variant="body2" color="white">Filtrer på slekt</Typography>
        </InputLabel>
        <Select
          disableUnderline
          multiple
          value={fungiGenus}
          onChange={handleChange}
          renderValue={(selected) => (
            <Typography variant="body2" color="white" 
              sx={{  
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {selected.join(', ')}
            </Typography>
          )}
          MenuProps={MenuProps}
        >
          {names.map((name) => (
            <MenuItem key={name} value={name}>
              <Checkbox checked={fungiGenus.includes(name)} 
                sx={{
                  color: flame,
                  '&.Mui-checked': {
                    color: flame,
                  },
                }}
              />
              <Typography variant='body2'>{name}</Typography>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
