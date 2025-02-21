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

interface TrackedUser {
  deviceId: string;
  zoneN: string;
}

interface RoomMapProps {
  zoneN: string;
  trackedPersons: string[];
}

const RoomMap: React.FC<RoomMapProps> = ({ zoneN, trackedPersons }) => {
  const [user, setUser] = useState<{
    role: string;
    device_id: string;
    passport: string;
    zoneN: string;
  } | null>(null);
  const [userPosition, setUserPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [luggage, setLuggage] = useState<Luggage[]>([]);
  const [trackedUsers, setTrackedUsers] = useState<TrackedUser[]>([]);

  // Load user from localStorage
  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      if (storedUser?.device_id) {
        setUser(storedUser);
      }
    } catch (error) {
      console.error("❌ Error parsing user from localStorage:", error);
    }
  }, []);

  // Fetch user and luggage data
  useEffect(() => {
    if (!user || !user.device_id) return;

    const fetchData = async () => {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const response = await fetch(
          `${baseUrl}/api/get-info/myself?device_id=${user.device_id}&passport=${user.passport}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          },
        );

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();

        // Ensure user is only displayed in the correct zone
        if (data.zone === zoneN && zoneCoordinates[data.zone]) {
          setUserPosition(zoneCoordinates[data.zone]);
        } else {
          setUserPosition(null); // Hide user if not in this zone
        }

        // Ensure only luggage in the correct zone is displayed
        if (Array.isArray(data.luggage)) {
          setLuggage(data.luggage.filter((item) => item.zoneN === zoneN));
        } else {
          setLuggage([]);
        }
      } catch (error) {
        console.error("❌ Error fetching user data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [user, zoneN]);

  // Fetch tracked persons' locations every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      trackedPersons.forEach((deviceId) => fetchPersonZone(deviceId));
    }, 3000);

    return () => clearInterval(interval); // Cleanup interval on unmount
  }, [trackedPersons]);

  const fetchPersonZone = async (deviceId: string) => {
    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
      const response = await fetch(
        `${baseUrl}/api/get-info/myself?device_id=${deviceId}`,
      );

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
      const data = await response.json();

      if (data.zone && data.zone === zoneN && zoneCoordinates[data.zone]) {
        setTrackedUsers((prev) => [
          ...prev.filter((person) => person.deviceId !== deviceId),
          { deviceId, zoneN: data.zone },
        ]);
      } else {
        // Remove if user is in a different zone
        setTrackedUsers((prev) =>
          prev.filter((person) => person.deviceId !== deviceId),
        );
      }
    } catch (error) {
      console.error(`❌ Error fetching person ${deviceId} data:`, error);
    }
  };

  return (
    <div className="relative w-full h-full rounded-md border-2 border-gray-300">
      {/* User Marker (only if in the correct zone) */}
      {userPosition && (
        <div
          className="absolute w-10 h-10 bg-pink-200 rounded-full flex items-center justify-center text-white text-lg transform -translate-x-1/2 -translate-y-1/2 relative group"
          style={{ left: `${userPosition.x}%`, top: `${userPosition.y}%` }}
        >
          👤
          <div className="absolute hidden group-hover:flex flex-col bg-black text-white text-xs rounded-md p-2 shadow-lg z-20">
            <p>
              <strong>Role:</strong> {user?.role}
            </p>
            <p>
              <strong>Device ID:</strong> {user?.device_id}
            </p>
            <p>
              <strong>Passport:</strong> {user?.passport}
            </p>
          </div>
        </div>
      )}

      {/* Luggage Markers (only for correct zone) */}
      {luggage.map((item) => {
        const luggagePosition = zoneCoordinates[item.zoneN];
        if (!luggagePosition) return null;

        return (
          <div
            key={item.luggageId}
            className="absolute w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white text-lg transform -translate-x-1/2 -translate-y-1/2 relative group"
            style={{
              left: `${luggagePosition.x}%`,
              top: `${luggagePosition.y}%`,
            }}
          >
            🎒
            <div className="absolute hidden group-hover:flex flex-col bg-black text-white text-xs rounded-md p-2 shadow-lg z-20">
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

      {/* Tracked Persons Markers (only for correct zone) */}
      {trackedUsers.map((tracked) => {
        const trackedPosition = zoneCoordinates[tracked.zoneN];
        if (!trackedPosition) return null;

        return (
          <div
            key={tracked.deviceId}
            className="absolute w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white text-lg transform -translate-x-1/2 -translate-y-1/2 relative group"
            style={{
              left: `${trackedPosition.x}%`,
              top: `${trackedPosition.y}%`,
            }}
          >
            🧑‍💼
            <div className="absolute hidden group-hover:flex flex-col bg-black text-white text-xs rounded-md p-2 shadow-lg z-20">
              <p>
                <strong>Device ID:</strong> {tracked.deviceId}
              </p>
              <p>
                <strong>Zone:</strong> {tracked.zoneN}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RoomMap;
