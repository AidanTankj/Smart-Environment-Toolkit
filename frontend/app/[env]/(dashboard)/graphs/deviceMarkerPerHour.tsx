import React, { useEffect, useState } from "react";
import { useConfig } from "@/lib/config";

interface Device {
  id: string;
  picoId: number;
  zoneN: string;
  x: number;
  y: number;
  createdAt: string;
}

// Role colors for better distinction (optional, can be removed)
const roleColors: { [key: string]: string } = {
  visitor: "bg-green-500",
  passenger: "bg-blue-500",
  staff: "bg-red-500",
  luggage: "bg-yellow-500",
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
        console.log("Response movement:", data);
        const movementData = data.movements || [];

        // Track the latest movement per `picoId`
        const latestMovements: Record<number, any> = {};
        movementData.forEach((movement: any) => {
          if (
            !latestMovements[movement.picoId] ||
            new Date(movement.createdAt) >
            new Date(latestMovements[movement.picoId].createdAt)
          ) {
            latestMovements[movement.picoId] = movement;
          }
        });

        // Convert to array
        const latestFilteredData = Object.values(latestMovements);

        // Filter data to only include devices from the given `zoneN`
        const filteredData = latestFilteredData.filter(
          (movement: any) => movement.zoneN === zoneN,
        );

        // Convert movement data to device locations
        const newData: Device[] = filteredData.map((movement: any) => ({
          id: `device-${movement.picoId}`,
          picoId: movement.picoId,
          zoneN: movement.zoneN,
          x: Math.random() * 90 + 5, // Spread within 5% - 95%
          y: Math.random() * 90 + 5,
          createdAt: movement.createdAt,
        }));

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
          className={`absolute w-8 h-8 ${roleColors[device.picoId % 4] || "bg-gray-500"} 
            rounded-full flex items-center justify-center text-white text-xs font-semibold 
            transform -translate-x-1/2 -translate-y-1/2 relative group`}
          style={{
            left: `${device.x}%`,
            top: `${device.y}%`,
          }}
        >
          {/* Display picoId instead of role */}
          {device.picoId}

          {/* Tooltip (Appears on Hover) */}
          <div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 
            bg-black text-white text-xs rounded-md px-2 py-1 shadow-lg opacity-0 
            group-hover:opacity-100 transition-opacity whitespace-nowrap z-10"
          >
            <p>Pico ID:{device.picoId}</p>
            <p>Zone: {device.zoneN}</p>
            <p>Last Seen: {new Date(device.createdAt).toLocaleString()}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RoomMap;
