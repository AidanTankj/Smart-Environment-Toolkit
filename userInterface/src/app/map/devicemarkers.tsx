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

const markerStyle = (x: number | null, y: number | null): React.CSSProperties => ({
  position: "absolute",
  left: x !== null ? `${x}%` : "50%", // ✅ Fallback to center if null
  top: y !== null ? `${y}%` : "50%",
  transform: "translate(-50%, -50%)",
  zIndex: 10,
  backgroundColor: "red",
  width: 30,
  height: 30,
  borderRadius: "50%",
});

const RoomMap: React.FC<RoomMapProps> = ({ zoneN, trackedPersons }) => {
  const [user, setUser] = useState<{
    role: string;
    device_id: string;
    passport: string;
    zoneN: string;
  } | null>(null);

  const [userPosition, setUserPosition] = useState<{ x: number; y: number } | null>(null);
  const [luggage, setLuggage] = useState<Luggage[]>([]);
  const [trackedUsers, setTrackedUsers] = useState<TrackedUser[]>([]);

  // ✅ Debugging: Log positions & data
  useEffect(() => {
    console.log("User Position:", userPosition);
    console.log("Tracked Users:", trackedUsers);
    console.log("Luggage Data:", luggage);
  }, [userPosition, trackedUsers, luggage]);

  useEffect(() => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      if (storedUser?.device_id) {
        setUser(storedUser);
      }
    } catch (error) {
      console.error("❌ Error loading user from localStorage:", error);
    }
  }, []);

  useEffect(() => {
    const fetchUserLocation = async () => {
      try {
        if (!trackedPersons.length) return;

        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const response = await fetch(`${baseUrl}/api/get-info/myself?device_id=${trackedPersons[0]}`);

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();

        console.log("✅ User Location Data:", data);

        if (data.zone && zoneCoordinates[data.zone]) {
          setUserPosition(zoneCoordinates[data.zone]);
        } else {
          setUserPosition(null);
          console.warn("❌ No valid zone found in data:", data.zone);
        }
      } catch (error) {
        console.error("❌ Error fetching user location:", error);
      }
    };

    fetchUserLocation();
    const interval = setInterval(fetchUserLocation, 3000);
    return () => clearInterval(interval);
  }, [trackedPersons]);

  useEffect(() => {
    if (!user?.device_id) return;

    const fetchData = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const response = await fetch(`${baseUrl}/api/get-info/myself?device_id=${user.device_id}`);

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();

        console.log("✅ User Data Fetched:", data);

        if (data.zone && data.zone === zoneN && zoneCoordinates[data.zone]) {
          setUserPosition(zoneCoordinates[data.zone]);
        } else {
          setUserPosition(null);
        }

        setLuggage(data.luggage?.filter((item) => item.zoneN === zoneN) || []);
      } catch (error) {
        console.error("❌ Error fetching user data:", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, [user, zoneN]);

  useEffect(() => {
    const fetchPersonZone = async (deviceId: string) => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const response = await fetch(`${baseUrl}/api/get-info/myself?device_id=${deviceId}`);

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
        const data = await response.json();

        if (data.zone && data.zone === zoneN && zoneCoordinates[data.zone]) {
          setTrackedUsers((prev) => [
            ...prev.filter((person) => person.deviceId !== deviceId),
            { deviceId, zoneN: data.zone },
          ]);
        } else {
          setTrackedUsers((prev) => prev.filter((person) => person.deviceId !== deviceId));
        }
      } catch (error) {
        console.error(`❌ Error fetching person ${deviceId} data:`, error);
      }
    };

    const interval = setInterval(() => {
      trackedPersons.forEach(fetchPersonZone);
    }, 3000);

    return () => clearInterval(interval);
  }, [trackedPersons, zoneN]);

  return (
    <div className="relative w-full h-full rounded-md border-2 border-gray-300">
      {/* ✅ User Marker */}
      {userPosition && (
        <div className="absolute w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white text-lg transform -translate-x-1/2 -translate-y-1/2 group"
          style={markerStyle(userPosition.x, userPosition.y)}
        >
          👤
          <div className="absolute hidden group-hover:flex flex-col bg-black text-white text-xs rounded-md p-2 shadow-lg z-20">
            <p><strong>Role:</strong> {user?.role}</p>
            <p><strong>Device ID:</strong> {user?.device_id}</p>
          </div>
        </div>
      )}

      {/* ✅ Luggage Markers */}
      {luggage.map((item) => {
        const luggagePosition = zoneCoordinates[item.zoneN];
        if (!luggagePosition) return null;

        return (
          <div key={item.luggageId} className="absolute w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm transform -translate-x-1/2 -translate-y-1/2"
            style={markerStyle(luggagePosition.x, luggagePosition.y)}
          >
            🎒
          </div>
        );
      })}

      {/* ✅ Tracked Persons Markers */}
      {trackedUsers.map((tracked) => {
        const trackedPosition = zoneCoordinates[tracked.zoneN];
        if (!trackedPosition) return null;

        return (
          <div key={tracked.deviceId} className="absolute w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white text-lg transform -translate-x-1/2 -translate-y-1/2"
            style={markerStyle(trackedPosition.x, trackedPosition.y)}
          >
            🧑‍💼
          </div>
        );
      })}
    </div>
  );
};

export default RoomMap;
