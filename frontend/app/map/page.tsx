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
        { id: "device1", x: Math.random() * 400, y: Math.random() * 400 },
        { id: "device2", x: Math.random() * 400, y: Math.random() * 400 },
        { id: "device3", x: Math.random() * 400, y: Math.random() * 400 },
      ];
      setDevices(newData);
    };

    fetchDeviceData();
    const interval = setInterval(fetchDeviceData, 2000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <div className="relative mx-auto mt-10 w-[400px] h-[400px] bg-gray-200 border border-gray-400 rounded-md">
      {/* Router */}
      <div
        style={{ left: "5px", top: "5px" }}
        className="absolute w-4 h-4 bg-red-500 rounded-full"
      />
      <div
        style={{ left: "380px", top: "5px" }}
        className="absolute w-4 h-4 bg-red-500 rounded-full"
      />
      <div
        style={{ left: "5px", top: "380px" }}
        className="absolute w-4 h-4 bg-red-500 rounded-full"
      />


      {devices.map((device) => (
        <div
          key={device.id}
          title={device.id}
          style={{
            left: `${device.x}px`,
            top: `${device.y}px`,
          }}
          className="absolute w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs"
        >
          {device.id}
        </div>
      ))}
    </div>
  );
};

export default RoomMap;
