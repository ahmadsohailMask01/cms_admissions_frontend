import * as React from 'react';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormControl from '@mui/material/FormControl';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      width: 250,
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      marginTop: 0.5,
      marginBottom: 0.5,
    },
  },
};

export default function MultipleSelectCheckmarks({ value, onChange, options }) {
  // Helper function to get selected names
  const getSelectedNames = (selectedIds) => {
    const selectedOptions = options.filter(option => selectedIds.includes(option.id));
    return selectedOptions.map(option => option.name).join(', ');
  };

  return (
    <FormControl sx={{ m: 1, width: 250 }}>
      <Select
        labelId="multiple-checkbox-label"
        multiple
        value={value}
        onChange={onChange}
        renderValue={(selected) => getSelectedNames(selected)}
        MenuProps={MenuProps}
        sx={{ height: 30 }} // Adjusted height for the visible part of the Select
      >
        {options.map((option) => (
          <MenuItem key={option.id} value={option.id}>
            <Checkbox checked={value.indexOf(option.id) > -1} />
            <ListItemText primary={option.name} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
