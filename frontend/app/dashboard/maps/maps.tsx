"use client";
import { useState, useEffect } from "react";
import FreeGrid from "@/components/ui/draggableGrid";
import bg from "@/components/airport-map.png";
import RoomMap from "@/app/map/devicemarkers";

export default function mapspage() {

  const [fetchedData, setFetchedData] = useState<any | null>(null); // Temporary storage before updating the main state
  const [values, setValues] = useState<any[]>([]); // Store combined data for rendering
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

        // Fetch data from all endpoints
        const [response1, response2, response3, response4] = await Promise.all([
          fetch(`${baseUrl}/api/get-info/all-passengers-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/all-staff-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/all-luggages-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/latest-temps-by-zone`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
        ]);

        const parseJSON = async (response: Response) => {
          try {
            return await response.json();
          } catch (error) {
            console.error("Invalid JSON response:", error);
            return {}; // Return empty object to avoid undefined errors
          }
        };

        const [passengers, staff, luggage, temperature] = await Promise.all([
          parseJSON(response1),
          parseJSON(response2),
          parseJSON(response3),
          parseJSON(response4),
        ]);

        console.log("single temp", temperature);

        // Store fetched data separately before updating state
        setFetchedData({
          passengers: Array.isArray(passengers?.allPassengersLocations)
            ? passengers.allPassengersLocations
            : [],
          staff: Array.isArray(staff?.allStaffsLocations)
            ? staff.allStaffsLocations
            : [],
          luggage: Array.isArray(luggage?.allLuggagesLocations)
            ? luggage.allLuggagesLocations
            : [],
          temperature: Array.isArray(temperature?.values) // ✅ Fix: Access `values`
            ? temperature.values
            : [],
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData(); // Fetch the data when the component mounts
    const interval = setInterval(fetchData, 5000); // Refresh every 5s
    return () => clearInterval(interval);
  }, []); // Runs only on mount

  useEffect(() => {
    if (fetchedData) {
      console.log("🚀 Updating State with MAP:", fetchedData);

      const quadrantData = Array.from({ length: 6 }, (_, index) => {
        const zoneString = (1+ index).toString(); // Ensure it's compared as a string

        return {
          passenger:
            fetchedData.passengers.filter((p) => p.zoneN === zoneString)
              .length || 0,
          staff:
            fetchedData.staff.filter((s) => s.zoneN === zoneString).length || 0,
          luggage:
            fetchedData.luggage.filter((l) => l.zoneN === zoneString).length ||
            0,
          temperature:
            fetchedData.temperature.find((t) => t.zoneN === zoneString)?.temp ||
            0, // Find the temperature for the zone
        };
      });

      console.log("✅ Final Quadrant Data:", quadrantData);
      setValues(quadrantData);
    }
  }, [fetchedData]);


/*   useEffect(() => {
    async function fetchData() {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

        // Fetch data from all endpoints
        const [response1, response2, response3, response4] = await Promise.all([
          fetch(`${baseUrl}/api/get-info/all-passengers-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/all-staff-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/all-luggages-locations`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
          fetch(`${baseUrl}/api/get-info/latest-temps-by-zone`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }),
        ]);

        const parseJSON = async (response: Response) => {
          try {
            return await response.json();
          } catch (error) {
            console.error("Invalid JSON response:", error);
            return {}; // Return empty object to avoid undefined errors
          }
        };

        const [passengers, staff, luggage, temperature] = await Promise.all([
          parseJSON(response1),
          parseJSON(response2),
          parseJSON(response3),
          parseJSON(response4),
        ]);

        console.log("single temp", temperature);

        // Store fetched data separately before updating state
        setFetchedData({
          passengers: Array.isArray(passengers?.allPassengersLocations)
            ? passengers.allPassengersLocations
            : [],
          staff: Array.isArray(staff?.allStaffsLocations)
            ? staff.allStaffsLocations
            : [],
          luggage: Array.isArray(luggage?.allLuggagesLocations)
            ? luggage.allLuggagesLocations
            : [],
          temperature: Array.isArray(temperature?.values) // ✅ Fix: Access `values`
            ? temperature.values
            : [],
        });
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchData(); // Fetch the data when the component mounts
    const interval = setInterval(fetchData, 5000); // Refresh every 5s
    return () => clearInterval(interval);
  }, []); // Runs only on mount

  useEffect(() => {
    if (fetchedData) {
      console.log("🚀 Updating State with MAP:", fetchedData);

      const quadrantData = Array.from({ length: 6 }, (_, index) => {
        const zoneString = (1+ index).toString(); // Ensure it's compared as a string

        return {
          passenger:
            fetchedData.passengers.filter((p) => p.zoneN === zoneString)
              .length || 0,
          staff:
            fetchedData.staff.filter((s) => s.zoneN === zoneString).length || 0,
          luggage:
            fetchedData.luggage.filter((l) => l.zoneN === zoneString).length ||
            0,
          temperature:
            fetchedData.temperature.find((t) => t.zoneN === zoneString)?.temp ||
            0, // Find the temperature for the zone
        };
      });

      console.log("✅ Final Quadrant Data:", quadrantData);
      setValues(quadrantData);
    }
  }, [fetchedData]);
 */
  return (
    <div className="flex justify-center items-center container mx-auto py-10 w-full overflow-hidden">
      <div className="bg-[url('/airport-map.png')] bg-cover w-full md:w-[90%] lg:w-[80%] aspect-[2.4/1] border-5 border-gray-400 grid grid-cols-3 grid-rows-2">
        {loading ? (
            <div className="col-span-3 row-span-2 flex justify-center items-center">
              <p className="text-lg">Loading data...</p>
            </div>
          ) : error ? (
            <div className="col-span-3 row-span-2 flex justify-center items-center">
              <p className="text-lg text-red-500">Error: {error}</p>
            </div>
          ) : (
            values.length === 6 && // Check if the data has been loaded and contains 6 items
            values.map((item, index) => (
              <div
                key={index}
                className="text-[clamp(0rem,1.2vw,1.2rem)] flex flex-col justify-center items-center p-4 text-center"
              >
                <span className="font-bold">Zone {index + 1}</span>
                <RoomMap />

               {/*  <span className="text-blue-600">
                  🧑‍🤝‍🧑 Passengers: {item.passenger}
                </span>
                <span className="text-green-600">👨‍✈️ Staff: {item.staff}</span>
                <span className="text-orange-600">
                  🧳 Luggage: {item.luggage}
                </span>
                <span className="text-red-600">
                  🌡️ Temperature: {item.temperature}
                </span> */}


              </div>
            ))
          )}
      </div>
    </div>
  );
}
