"use client";
import React, { useState } from 'react';

interface ColorPickerProps {
  onColorChange: (color: string) => void; // Callback prop
}

export default function ColorPicker({ onColorChange }: ColorPickerProps) {
  const [color, setColor] = useState('#000000'); // Default color


  const handleColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = event.target.value;
    setColor(newColor);
    onColorChange(newColor); // Call the callback with the new color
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
} 
