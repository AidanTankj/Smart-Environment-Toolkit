"use client";

import React, { useEffect, useState } from "react";

interface Device {
  id: string;
  x: number;
  y: number;
}

interface RoomMapProps {
  user?: Device | null; // Primary logged-in user
  extraPeople?: Device[]; // Additional users
  luggage?: Device[] ; // Luggage locations
}

const RoomMap: React.FC<RoomMapProps> = ({ user, extraPeople = [], luggage = [] }) => {
  const [devices, setDevices] = useState<Device[]>([]);

  useEffect(() => {
    console.log("RoomMap received user:", user);
  }, [user]);

  useEffect(() => {
    function generateRandomPosition() {
      return { x: Math.random() * 150, y: Math.random() * 150 };
    }

    // Combine user, extra people, and luggage into one array
    const allDevices: Device[] = [];

    if (user) {
      allDevices.push({ id: user.id, ...generateRandomPosition() });
    }

    extraPeople.forEach((person) => {
      allDevices.push({ id: person.id, ...generateRandomPosition() });
    });

    luggage.forEach((item) => {
      allDevices.push({ id: item.id, ...generateRandomPosition() });
    });

    setDevices(allDevices);

    const interval = setInterval(() => {
      setDevices((prevDevices) =>
        prevDevices.map((device) => ({
          ...device,
          x: Math.random() * 150,
          y: Math.random() * 150,
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [user, extraPeople, luggage]);

  return (
    <div className="relative mx-auto w-[300px] h-[300px] rounded-md border border-gray-400">
      {devices.map((device, index) => (
        <div
          key={device.id || index}
          title={device.id}
          style={{
            left: `${device.x}px`,
            top: `${device.y}px`,
          }}
          className="absolute w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs shadow-md"
        >
          {device.id}
        </div>
      ))}
    </div>
  );
};

export default RoomMap;
