"use client";
import { useState, useEffect } from "react";
import RoomMap from "@/app/map/devicemarkers";
import { Slider } from "@/components/ui/slider"
import DateSlider from "@/components/ui/date-slider";
import ZoneStatistics from "./mapData";
import Image from "next/image";


export default function mapspage() {
  const [fetchedData, setFetchedData] = useState<any | null>(null); // Temporary storage before updating the main state
  const [values, setValues] = useState<any[]>([]); // Store combined data for rendering
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState({
    visitors: 0,
    passengers: 0,
    luggage: 0,
    staff: 0,
    zones: 0,
    temperatures: Array(6).fill({
      zone: "",
      temp: 0,
    }),
  });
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

    <div className="flex flex-col overflow-hidden w-full space-y-6 justify-center items-center py-10">
      <div className="w-screen justify-center items-center overflow-auto">
        <div className="relative max-lg:w-[852px] max-lg:mx-auto ml-[calc(6.3rem)] w-[calc(100%-12rem)] border-2 border-red-500" style={{ }}>
      
          {/* Map */}
          <Image
            src="/airport-map.png"
            alt="Landscape Image"
            width={3400}
            height={1396}
            className="object-cover w-full h-full border-2 border-blue-500"
            unoptimized
          />

          {/* Grid */}
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 w-full h-full border-2 border-green-500">
            {loading ? (
              <div className="col-span-3 row-span-2 flex justify-center items-center">
                <p className="text-lg">Loading data...</p>
              </div>
            ) : error ? (
              <div className="col-span-3 row-span-2 flex justify-center items-center">
                <p className="text-lg text-red-500">Error: {error}</p>
              </div>
            ) : (
              values.length === 6 && // Check correct number of data
              values.map((item, index) => (
                <div
                  key={index}
                  className="text-[clamp(0rem,1.2vw,1.2rem)] flex flex-col justify-center items-center p-4 text-center"
                >
                  <span className="font-bold max-lg:text-base">Zone {index + 1}</span>
                  <RoomMap />

                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <DateSlider />

      <div className="!mt-20 w-full md:w-[90%] lg:w-[80%] max-w-full">
        <ZoneStatistics />
      </div>
    </div>
  );
}
