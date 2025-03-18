"use client";
import React, { useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './dropdown-menu';
import { Button } from './button';

interface ColorSelectorDropdownProps {
  onColorSelect: (color: string) => void;
}

export const ColorSelectorDropdown: React.FC<ColorSelectorDropdownProps> = ({ onColorSelect }) => {
  const colors = ["Blue", "Green", "Red", "Yellow", "White", "Pink"];
  const [selectedColor, setSelectedColor] = useState<string>(colors[0]);

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    onColorSelect(color);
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
