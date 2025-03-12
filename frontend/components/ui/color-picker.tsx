"use client";
import React, { useState } from 'react';

export default function ColorPicker() {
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
}