import React, { useEffect, useState } from "react";

const zoneCoordinates: { [key: string]: { x: number; y: number } } = {
  "1": { x: 20, y: 20 },
  "2": { x: 50, y: 30 },
  "3": { x: 80, y: 50 },
  "4": { x: 30, y: 70 },
  "5": { x: 70, y: 90 },
};

const RoomMap = ({ zoneN }: { zoneN: string }) => {
  const [user, setUser] = useState<{ role: string; device_id: string } | null>(
    null,
  );
  const [userPosition, setUserPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");

      if (!storedUser || !storedUser.device_id) {
        console.warn("⚠️ No valid user found in localStorage");
        return;
      }

      console.log("✅ Stored User:", storedUser);
      setUser(storedUser);
    } catch (error) {
      console.error("❌ Error parsing user from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    if (!user || !user.device_id) {
      console.warn("⏳ Skipping fetch: user or device_id is missing");
      return;
    }

    const fetchData = async () => {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        console.log(`📡 Fetching zone data for device_id=${user.device_id}`);

        const response = await fetch(
          `${baseUrl}/api/get-info/myself?device_id=${user.device_id}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        console.log("✅ Received Zone Data:", data);

        if (data.zone === zoneN && zoneCoordinates[data.zone]) {
          setUserPosition(zoneCoordinates[data.zone]); // Update user position
        }
      } catch (error) {
        console.error("❌ Error fetching entity data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [user]);

  return (
    <div className="relative w-full h-full rounded-md border-2 border-gray-300">
      {userPosition && user && (
        <div
          className="absolute w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs transform -translate-x-1/2 -translate-y-1/2 relative group"
          style={{
            left: `${userPosition.x}%`,
            top: `${userPosition.y}%`,
          }}
        >
          👤
          {/* Tooltip */}
          <div
            className="absolute hidden group-hover:flex flex-col bg-black text-white text-xs rounded-md p-2 shadow-lg z-20"
            style={{
              bottom: userPosition.y < 20 ? "auto" : "8px",
              top: userPosition.y < 20 ? "8px" : "auto",
              left: userPosition.x > 80 ? "auto" : "0",
              right: userPosition.x > 80 ? "0" : "auto",
              whiteSpace: "nowrap",
            }}
          >
            <p>
              <strong>Role:</strong> {user.role}
            </p>
            <p>
              <strong>Device ID:</strong> {user.device_id}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomMap;
