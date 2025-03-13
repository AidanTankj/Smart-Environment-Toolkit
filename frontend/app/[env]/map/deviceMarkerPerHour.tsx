import React, { useEffect, useState } from "react";
import { useConfig } from "../lib/config";

interface Device {
  id: string;
  role: string;
  zoneN: string;
  x: number;
  y: number;
  createdAt: string;
}

const roleColors: { [key: string]: string } = {
  visitor: "bg-green-500", // Visitors → Green
  passenger: "bg-blue-500", // Passengers → Blue
  staff: "bg-red-500", // Staff → Red
  luggage: "bg-yellow-500", // Luggage → Yellow
};

const RoomMap = ({
  selectedTime,
  zoneN,
}: {
  selectedTime: Date;
  zoneN: string;
}) => {
  const [devices, setDevices] = useState<Device[]>([]);

  const { config } = useConfig();

  useEffect(() => {
    async function fetchDeviceData() {
      console.log(`Fetching device data for Zone ${zoneN} at:`, selectedTime);
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const formattedTime = selectedTime.toISOString(); // Convert timestamp to ISO format

        // Fetch movements at a specific time
        const response = await fetch(
          `${baseUrl}/api/history/movement-hour?startTime=${formattedTime}&endTime=${formattedTime}&id=${config.id}`,
        );

        if (!response.ok) throw new Error("Failed to fetch history");

        const data = await response.json();
        console.log("Response movement!!!:", data);
        const movementData = data.movements || [];
        console.log("Movement data:", movementData);

        const latestMovements: Record<string, any> = {};
        movementData.forEach((movement: any) => {
          if (
            !latestMovements[movement.picoId] ||
            new Date(movement.createdAt) >
            new Date(latestMovements[movement.picoId].createdAt)
          ) {
            latestMovements[movement.picoId] = movement;
          }
        });

        const latestFilteredData = Object.values(latestMovements);

        // Filter data to only include devices from the given `zoneN`
        const filteredData = latestFilteredData.filter(
          (movement: any) => movement.zoneN === zoneN,
        );

        // Convert movement data to device locations
        const newData: Device[] = filteredData.map(
          (movement: any, index: number) => ({
            id: `device-${movement.role}-${movement.picoId}`,
            role: movement.role,
            picoId: movement.picoId,
            zoneN: movement.zoneN,
            x: Math.random() * 90 + 5, // Spread within 5% - 95%
            y: Math.random() * 90 + 5,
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
  }, [selectedTime, zoneN]); // Re-fetch when the selected time changes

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
          className={`absolute w-6 h-6 ${roleColors[device.role] || "bg-gray-500"} 
            rounded-full flex items-center justify-center text-white text-xs transform -translate-x-1/2 -translate-y-1/2`}
        >
          {device.role.charAt(0).toUpperCase()}
        </div>
      ))}
    </div>
  );
};

export default RoomMap;
