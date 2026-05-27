import * as React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";

export default function BasicSelect({
  value,
  setvalue,
}: {
  value: string;
  setvalue: any;
}) {
  const handleChange = (event: SelectChangeEvent) => {
    setvalue(event.target.value as string);
  };

  return (
    <Box className="h-24 m-6">
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">Ordenar por </InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          value={value}
          label="Age"
          onChange={handleChange}
        >
          <MenuItem value="0">Sin orden</MenuItem>
          <MenuItem value="a">Precio: menor a mayor</MenuItem>
          <MenuItem value="b">precio: mayor a menor</MenuItem>
          <MenuItem value="c">rating: menor a mayor</MenuItem>
          <MenuItem value="d">rating: mayor a menor</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}
