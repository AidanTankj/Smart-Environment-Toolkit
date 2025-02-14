import { useState } from "react";
import { Slider } from "@/components/ui/slider";

const last7Days = [...Array(7)].map((_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - i);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}).reverse();

export default function DateSlider() {
  const [selectedIndex, setSelectedIndex] = useState(6); // Default to latest date

  const handleSliderChange = (value: number[]) => {
    setSelectedIndex(value[0]);
  };

  return (
    <div className="relative w-1/2 flex flex-col items-center !mt-10">
      {/* Marker */}
      <div
        className="absolute -top-6 text-xs font-semibold text-white text-center bg-black px-4 w-20 py-1 rounded"
        style={{
          left: `${(selectedIndex / (last7Days.length - 1)) * 100}%`,
          transform: "translateX(-50%)",
        }}
      >
        {last7Days[selectedIndex]}
      </div>

      {/* Slider */}
      <Slider
        min={0}
        max={last7Days.length - 1}
        step={1}
        value={[selectedIndex]}
        onValueChange={handleSliderChange}
        className="w-full mt-3"
      />

      {/* Labels */}
      <div className="w-full flex justify-between text-xs text-white mt-2">
        {last7Days.map((date, index) => (
          <span key={index} className="w-10 text-center">
            {date}
          </span>
        ))}
      </div>
    </div>
  );
}
