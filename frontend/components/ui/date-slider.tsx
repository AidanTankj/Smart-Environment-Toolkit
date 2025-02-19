import { useState } from "react";
import { Slider } from "@/components/ui/slider";

const last24Hours = [...Array(24)].map((_, i) => {
  const date = new Date();
  date.setHours(date.getHours() - (23 - i));
  return date.toLocaleTimeString("en-US", { hour: "numeric", hour12: true });
});

// Override first and last label to be "LIVE"
last24Hours[23] = "LIVE";

export default function DateSlider() {
  const [selectedIndex, setSelectedIndex] = useState(23);

  const handleSliderChange = (value: number[]) => {
    setSelectedIndex(value[0]);
  };

  return (
    <div className="relative w-3/4 flex flex-col items-center !mt-10">
      {/* Marker showing selected hour */}
      <div
        className="absolute -top-6 text-xs font-semibold text-white text-center bg-black px-3 w-auto py-1 rounded"
        style={{
          left: `${(selectedIndex / (last24Hours.length - 1)) * 100}%`,
          transform: "translateX(-50%)",
        }}
      >
        {last24Hours[selectedIndex]}
      </div>

      {/* Slider */}
      <Slider
        min={0}
        max={last24Hours.length - 1}
        step={1}
        value={[selectedIndex]}
        onValueChange={handleSliderChange}
        className="w-full mt-3"
      />

      {/* Labels and Interval Markers */}
      <div className="w-full flex justify-between text-[12px] text-white mt-2 overflow-hidden">
        {last24Hours.map((hour, index) => (
          <span
            key={index}
            className={`w-10 text-center whitespace-nowrap ${
              index % 4 === 0 || index === 0 || index === 23 ? "visible" : "opacity-50"
            }`}
          >
            {index % 4 === 0 || index === 0 || index === 23 ? hour : "•"}
          </span>
        ))}
      </div>
    </div>
  );
}
