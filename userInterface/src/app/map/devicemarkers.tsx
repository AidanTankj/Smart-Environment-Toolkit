import React, { useEffect, useState } from "react";

const zoneCoordinates: { [key: string]: { x: number; y: number } } = {
  "1": { x: 20, y: 20 },
  "2": { x: 50, y: 30 },
  "3": { x: 80, y: 50 },
  "4": { x: 30, y: 70 },
  "5": { x: 70, y: 90 },
};

interface Luggage {
  luggageId: number;
  passengerId: string;
  createdAt: string;
  updatedAt: string;
  zoneN: string;
  picoId: number;
}

const RoomMap = ({ zoneN }: { zoneN: string }) => {
  const [user, setUser] = useState<{
    role: string;
    device_id: string;
    passport: string;
  } | null>(null);
  const [userPosition, setUserPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [luggage, setLuggage] = useState<Luggage[]>([]);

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
        console.log(
          `📡 Fetching zone and luggage data for device_id=${user.device_id}`,
        );

        const response = await fetch(
          `${baseUrl}/api/get-info/myself?device_id=${user.device_id}&passport=${user.passport}`,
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

        if (data.luggage && Array.isArray(data.luggage)) {
          const filteredLuggage = data.luggage.filter(
            (item) => item.zoneN === zoneN,
          );
          setLuggage(filteredLuggage);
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
      {/* User Icon */}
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
            <p>
              <strong>Passport:</strong> {user.passport}
            </p>
          </div>
        </div>
      )}

      {/* Luggage Icons */}
      {luggage.map((item) => {
        const luggagePosition = zoneCoordinates[item.zoneN];

        if (!luggagePosition) return null; // Skip if zone is not defined

        return (
          <div
            key={item.luggageId}
            className="absolute w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs transform -translate-x-1/2 -translate-y-1/2 relative group"
            style={{
              left: `${luggagePosition.x}%`,
              top: `${luggagePosition.y}%`,
            }}
          >
            🎒
            {/* Tooltip */}
            <div
              className="absolute hidden group-hover:flex flex-col bg-black text-white text-xs rounded-md p-2 shadow-lg z-20"
              style={{
                bottom: luggagePosition.y < 20 ? "auto" : "8px",
                top: luggagePosition.y < 20 ? "8px" : "auto",
                left: luggagePosition.x > 80 ? "auto" : "0",
                right: luggagePosition.x > 80 ? "0" : "auto",
                whiteSpace: "nowrap",
              }}
            >
              <p>
                <strong>Luggage ID:</strong> {item.luggageId}
              </p>
              <p>
                <strong>Zone:</strong> {item.zoneN}
              </p>
              <p>
                <strong>Pico ID:</strong> {item.picoId}
              </p>
              <p>
                <strong>Last Updated:</strong>{" "}
                {new Date(item.updatedAt).toLocaleString()}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RoomMap;
