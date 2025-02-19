"use client";

import React, { useEffect, useState } from "react";

interface Device {
  id: string;
  x: number;
  y: number;
}

const RoomMap = () => {
  const [devices, setDevices] = useState<Device[]>([]);

  useEffect(() => {
    // API for device location
    const fetchDeviceData = () => {
      // Mock data
      const newData: Device[] = [
        { id: "", x: Math.random() * 100, y: Math.random() * 100 }, // Use percentages instead of pixels
        { id: "", x: Math.random() * 100, y: Math.random() * 100 },
        { id: "", x: Math.random() * 100, y: Math.random() * 100 },
      ];
      setDevices(newData);
    };

    fetchDeviceData();
    const interval = setInterval(fetchDeviceData, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full rounded-md border-2 border-gray-300">
      {devices.map((device) => (
        <div
          key={device.id}
          title={device.id}
          style={{
            left: `${device.x}%`, // Use percentages for positioning
            top: `${device.y}%`, // Use percentages for positioning
          }}
          className="absolute w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs transform -translate-x-1/2 -translate-y-1/2" // Center the marker
        >
          {device.id}
        </div>
      ))}
    </div>
  );
};

export default RoomMap;