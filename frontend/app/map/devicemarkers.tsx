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
      // Mock 
      const newData: Device[] = [
        { id: "device1", x: Math.random() * 150, y: Math.random() * 150 },
        { id: "device2", x: Math.random() * 150, y: Math.random() * 150 },
        { id: "device3", x: Math.random() * 150, y: Math.random() * 150 },
      ];
      setDevices(newData);
    };

    fetchDeviceData();
    const interval = setInterval(fetchDeviceData, 5000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="relative mx-auto w-[200px] h-[200px] rounded-md">
      {devices.map((device) => (
        <div
          key={device.id}
          title={device.id}
          style={{
            left: `${device.x}px`,
            top: `${device.y}px`,
          }}
          className="absolute w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs"
        >
          {device.id}
        </div>
      ))}
    </div>
  );
};

export default RoomMap;
