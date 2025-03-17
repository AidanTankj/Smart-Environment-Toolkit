import React, { useEffect, useState, useRef } from "react";
import { useConfig } from "@/lib/config";

interface Entity {
  id: string;
  type: string;
  zoneN: string;
  x?: number;
  y?: number;
  picoId?: string;
  name?: string;
  surname?: string;
  info?: Record<string, any>;
}

const SAFE_MARGIN = 10;
const MAX_X = 90 - SAFE_MARGIN;
const MAX_Y = 90 - SAFE_MARGIN;
const MIN_X = SAFE_MARGIN;
const MIN_Y = SAFE_MARGIN;

// Predefined 10 Colors (Looped Over)
const colorList = [
  "bg-blue-500",
  "bg-red-500",
  "bg-yellow-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-teal-500",
  "bg-indigo-500",
  "bg-gray-500",
];

const getRandomPosition = () => ({
  x: Math.random() * (MAX_X - MIN_X) + MIN_X,
  y: Math.random() * (MAX_Y - MIN_Y) + MIN_Y,
});

const RoomMap = ({ zoneN }: { zoneN: string }) => {
  const [entities, setEntities] = useState<Record<string, Entity[]>>({});
  const entityPositionsRef = useRef<Record<string, { x: number; y: number }>>(
    {},
  );

  const { config } = useConfig();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  useEffect(() => {
    async function fetchData() {
      try {
        if (!config?.id) {
          console.error("Config ID is missing!");
          return;
        }

        const response = await fetch(
          `${baseUrl}/api/get-info/env-data?id=${config.id}`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          },
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch data: ${response.statusText}`);
        }

        const data = await response.json();
        console.log("Entities before filtering:", data.entities);

        const rawEntities = data.entities ?? {};
        if (typeof rawEntities !== "object") {
          console.error("Invalid entity data received:", rawEntities);
          setEntities({});
          return;
        }

        // Filter by zoneN and assign positions if not set
        const filteredEntities = Object.fromEntries(
          Object.entries(rawEntities).map(([role, roleEntities]) => [
            role,
            Array.isArray(roleEntities)
              ? roleEntities
                .filter((entity: Entity) => entity.zoneN === zoneN)
                .map((entity: Entity) => ({
                  ...entity,
                  x:
                    entityPositionsRef.current[entity.id]?.x ??
                    getRandomPosition().x,
                  y:
                    entityPositionsRef.current[entity.id]?.y ??
                    getRandomPosition().y,
                }))
              : [],
          ]),
        );

        // Store positions in ref to prevent re-randomization
        Object.values(filteredEntities)
          .flat()
          .forEach((entity) => {
            entityPositionsRef.current[entity.id] = {
              x: entity.x,
              y: entity.y,
            };
          });

        console.log("Filtered Entities with Positions:", filteredEntities);
        setEntities(filteredEntities);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [config.id, zoneN]);

  return (
    <div className="relative w-full h-full rounded-md border-2 z-10 border-gray-300">
      {Object.keys(entities).length > 0 ? (
        Object.entries(entities).map(([role, roleEntities], roleIndex) =>
          roleEntities.map((entity, entityIndex) => {
            const tooltipClass = `
              absolute whitespace-nowrap bg-black text-white text-xs rounded-md p-2 shadow-lg z-20
              ${entity.x < 20 ? "left-0 translate-x-0" : ""} 
              ${entity.x > 80 ? "right-0 translate-x-0" : ""}
            `;

            // Assign colors dynamically based on index
            const entityColor =
              colorList[(roleIndex + entityIndex) % colorList.length];

            return (
              <div
                key={entity.id}
                className={`absolute w-6 h-6 ${entityColor} 
                rounded-full flex items-center justify-center text-white text-xs transform -translate-x-1/2 -translate-y-1/2 relative group`}
                style={{
                  left: `${entity.x}%`,
                  top: `${entity.y}%`,
                }}
              >
                {role.charAt(0).toUpperCase()}

                {/* Tooltip with Extra Info */}
                <div
                  className={`${tooltipClass} hidden group-hover:flex flex-col`}
                  style={{
                    bottom: entity.y < 20 ? "auto" : "8px",
                    top: entity.y < 20 ? "8px" : "auto",
                  }}
                >
                  <p>
                    <strong>PicoId:</strong> {entity.picoId || "N/A"}
                  </p>

                  <p>
                    <strong>Type:</strong> {role}
                  </p>
                  <p>
                    <strong>Zone:</strong> {entity.zoneN}
                  </p>
                  {entity.name && entity.surname && (
                    <p>
                      <strong>Name:</strong> {entity.name} {entity.surname}
                    </p>
                  )}
                  {entity.info &&
                    Object.entries(entity.info ?? {}).map(([key, value]) => (
                      <p key={key}>
                        <strong>{key.replace(/([A-Z])/g, " $1")}:</strong>{" "}
                        {value}
                      </p>
                    ))}
                </div>
              </div>
            );
          }),
        )
      ) : (
        <p className="text-center text-gray-500">
          No entities found for this zone.
        </p>
      )}
    </div>
  );
};

export default RoomMap;
