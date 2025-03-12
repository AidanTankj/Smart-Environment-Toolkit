"use client";
import React, { useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu';
import { Button } from './button';

/* export default function ColorPicker() {
  const [color, setColor] = useState('#FFFFFF'); // Default color

  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setColor(event.target.value);
  };

  return (
    <div>
      <label htmlFor="colorInput"></label>
      <input
        type="color"
        id="colorInput"
        value={color}
        onChange={handleColorChange}
      />
    </div>
  );
} */

export const ColorSelectorDropdown = () => {
  const colors = ["Blue", "Green", "Red", "Yellow", "White", "Pink"];
  const [selectedColor, setSelectedColor] = useState<string>(colors[0]);

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
  };

  return (
    <div>
      <DropdownMenu>      
        <DropdownMenuTrigger asChild>
          <Button variant="outline">{selectedColor}</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {colors.map((color) => (
            <DropdownMenuItem
              key={color}
              onClick={() => handleColorChange(color)}
            >
              {color}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
