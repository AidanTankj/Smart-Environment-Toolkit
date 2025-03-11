import React, { useEffect, useState, useRef } from "react";

interface Entity {
  id: string;
  type: "passenger" | "staff" | "luggage" | "visitor";
  zoneN: string;
  x: number;
  y: number;
  info: Record<string, any>; // Stores additional info like passport, picoId, etc.
}

const SAFE_MARGIN = 10; // Minimum percentage away from edges
const MAX_X = 90 - SAFE_MARGIN;
const MAX_Y = 90 - SAFE_MARGIN;
const MIN_X = SAFE_MARGIN;
const MIN_Y = SAFE_MARGIN;

const getRandomPosition = () => ({
  x: Math.random() * (MAX_X - MIN_X) + MIN_X,
  y: Math.random() * (MAX_Y - MIN_Y) + MIN_Y,
});

const roleColors: { [key: string]: string } = {
  passenger: "bg-blue-500",
  staff: "bg-red-500",
  luggage: "bg-yellow-500",
  visitor: "bg-green-500",
};

const RoomMap = ({ zoneN }: { zoneN: string }) => {
  const [entities, setEntities] = useState<Entity[]>([]);
  const entityPositionsRef = useRef<Record<string, { x: number; y: number }>>(
    {},
  );

  useEffect(() => {
    async function fetchData() {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

        const [response1, response2, response3, response4] = await Promise.all([
          fetch(`${baseUrl}/api/get-info/all-passengers-locations`),
          fetch(`${baseUrl}/api/get-info/all-staff-locations`),
          fetch(`${baseUrl}/api/get-info/all-luggages-locations`),
          fetch(`${baseUrl}/api/get-info/all-visitors-locations`),
        ]);

        const parseJSON = async (response: Response) => {
          try {
            return await response.json();
          } catch (error) {
            console.error("Invalid JSON response:", error);
            return {};
          }
        };

        const [passengers, staff, luggage, visitors] = await Promise.all([
          parseJSON(response1),
          parseJSON(response2),
          parseJSON(response3),
          parseJSON(response4),
        ]);

        console.log("📌 Passengers:", passengers);
        console.log("📌 Staff:", staff);
        console.log("📌 Luggage:", luggage);
        console.log("📌 Visitors:", visitors);

        const newEntities: Entity[] = [];

        const processEntities = (
          data: any[],
          type: "passenger" | "staff" | "luggage" | "visitor",
          extraInfo: string[],
        ) => {
          data.forEach((item: any) => {
            if (item.zoneN === zoneN) {
              const id = `${type}-${item.picoId}`;
              const { x, y } =
                entityPositionsRef.current[id] || getRandomPosition();
              entityPositionsRef.current[id] = { x, y };

              const info: Record<string, any> = {};
              extraInfo.forEach((key) => {
                if (item[key]) info[key] = item[key];
              });

              newEntities.push({
                id,
                type,
                zoneN: item.zoneN,
                x,
                y,
                info,
              });
            }
          });
        };

        processEntities(passengers?.allPassengersLocations || [], "passenger", [
          "passport",
          "picoId",
        ]);
        processEntities(staff?.allStaffsLocations || [], "staff", ["picoId"]);
        processEntities(luggage?.allLuggagesLocations || [], "luggage", [
          "picoId",
        ]);
        processEntities(visitors?.allVisitorsLocations || [], "visitor", [
          "picoId",
        ]);

        console.log(`✅ Updated entities in Zone ${zoneN}:`, newEntities);
        setEntities(newEntities);
      } catch (error) {
        console.error("❌ Error fetching entity data:", error);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [zoneN]);

  return (
    <div className="relative w-full h-full rounded-md border-2 z-10 border-gray-300">
      {entities.map((entity) => {
        // Determine tooltip position dynamically
        const tooltipClass = `
          absolute whitespace-nowrap bg-black text-white text-xs rounded-md p-2 shadow-lg z-20
          ${entity.x < 20 ? "left-0 translate-x-0" : ""}  /* Prevent cut-off on the left */
          ${entity.x > 80 ? "right-0 translate-x-0" : ""} /* Prevent cut-off on the right */
        `;

        return (
          <div
            key={entity.id}
            className={`absolute w-6 h-6 ${roleColors[entity.type] || "bg-gray-500"} 
            rounded-full flex items-center justify-center text-white text-xs transform -translate-x-1/2 -translate-y-1/2 relative group`}
            style={{
              left: `${entity.x}%`,
              top: `${entity.y}%`,
            }}
          >
            {entity.type.charAt(0).toUpperCase()}

            {/* Tooltip with Extra Info */}
            <div
              className={`${tooltipClass} hidden group-hover:flex flex-col`}
              style={{
                bottom: entity.y < 20 ? "auto" : "8px", // Prevent cut-off at the top
                top: entity.y < 20 ? "8px" : "auto",
              }}
            >
              <p>
                <strong>Type:</strong> {entity.type}
              </p>
              <p>
                <strong>Zone:</strong> {entity.zoneN}
              </p>
              {Object.entries(entity.info).map(([key, value]) => (
                <p key={key}>
                  <strong>{key.replace(/([A-Z])/g, " $1")}:</strong> {value}
                </p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RoomMap;
