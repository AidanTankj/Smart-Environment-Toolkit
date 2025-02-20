import React, { useEffect, useState } from "react";

interface Device {
  id: string;
  role: string;
  zoneN: string;
  x: number;
  y: number;
  createdAt: string;
}

const RoomMap = ({ selectedTime, zoneN }: { selectedTime: Date; zoneN: string }) => {
  const [devices, setDevices] = useState<Device[]>([]);

  useEffect(() => {
    async function fetchDeviceData() {

      console.log(`Fetching device data for Zone ${zoneN} at:`, selectedTime);
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const formattedTime = selectedTime.toISOString(); // Convert timestamp to ISO format

        // Fetch movements at a specific time
        const response = await fetch(
          `${baseUrl}/api/history/movement-hour?startTime=${formattedTime}&endTime=${formattedTime}`,
        );

        if (!response.ok) throw new Error("Failed to fetch history");

        const data = await response.json();
        console.log("Response movement!!!:", data);
        const movementData = data.movements || [];
        console.log("Movement data:", movementData);

        // Filter data to only include devices from the given `zoneN`
        const filteredData = movementData.filter(
          (movement: any) => movement.zoneN === zoneN,
        );

        // Convert movement data to device locations
        const newData: Device[] = filteredData.map(
          (movement: any, index: number) => ({
            id: `device-${movement.role}-${index}`,
            role: movement.role,
            zoneN: movement.zoneN,
            x: getXCoordinate(movement.zoneN),
            y: getYCoordinate(movement.zoneN),
            createdAt: movement.createdAt,
          }),
        );
        console.log("New device data:", newData);

        setDevices(newData);
      } catch (error) {
        console.error("Error fetching device data:", error);
      }
    }

    fetchDeviceData();
  }, [selectedTime]); // Re-fetch when the selected time changes

  return (
    <div className="relative w-full h-full rounded-md border-2 border-gray-300">
      {devices.map((device) => (
        <div
          key={device.id}
          title={`${device.role} (Zone ${device.zoneN})`}
          style={{
            left: `${device.x}%`,
            top: `${device.y}%`,
          }}
          className="absolute w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs transform -translate-x-1/2 -translate-y-1/2"
        >
          {device.role.charAt(0).toUpperCase()}
        </div>
      ))}
    </div>
  );
};

// Helper functions to map zone numbers to x/y coordinates
const getXCoordinate = (zoneN: string) => {
  const positions: Record<string, number> = {
    "1": 10,
    "2": 30,
    "3": 50,
    "4": 70,
    "5": 90,
    "6": 80,
  };
  return positions[zoneN] || 0;
};

const getYCoordinate = (zoneN: string) => {
  const positions: Record<string, number> = {
    "1": 10,
    "2": 20,
    "3": 40,
    "4": 60,
    "5": 80,
    "6": 70,
  };
  return positions[zoneN] || 0;
};

export default RoomMap;
