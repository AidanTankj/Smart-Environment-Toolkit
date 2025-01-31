"use client"
import { useState, useEffect } from "react";


export default function MyComponent() {
  const [values, setValues] = useState<any[]>([]);  // Store combined data for rendering
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {

          const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

          const response1 = await fetch(`${baseUrl}/api/get-info/all-passengers-locations`,{
            method:"GET",
            headers:{
              "Content-Type": "application.json",
            },
            credentials: "include",
      });
          const response2 = await fetch(`${baseUrl}/api/get-info/all-staff-locations`,{
            method:"GET",
            headers:{
              "Content-Type": "application.json",
            },
            credentials: "include",
      });
          const response3 = await fetch(`${baseUrl}/api/get-info/all-luggages-locations`,{
            method:"GET",
            headers:{
              "Content-Type": "application.json",
            },
            credentials: "include",
      });
          const response4 = await fetch(`${baseUrl}/api/get-info/latest-temps-by-zone`,{
            method:"GET",
            headers:{
              "Content-Type": "application.json",
            },
            credentials: "include",
      });
            

        // Check if all responses are successful
        if (!response1.ok || !response2.ok || !response3.ok || !response4.ok) {
          throw new Error("One or more API requests failed.");
        }

        // Parse all responses as JSON
        const [passengers, staff, luggage, temperature] = await Promise.all([
          response1.json(),
          response2.json(),
          response3.json(),
          response4.json(),
        ]);

        // Combine the data from all APIs
        const combinedData = Array.from({ length }, (_, index) => ({
          passenger: passengers[index]?.passenger || 0,
          staff: staff[index]?.staff || 0,
          luggage: luggage[index]?.luggage || 0,
          temperature: temperature[index]?.temperature || 0,
        }));

        // Set the combined data to state
        setValues(combinedData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unknown error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchData(); // Fetch the data when the component mounts
  }, []);

  return (
    <div className="flex justify-center items-center container mx-auto py-10 w-full overflow-hidden">
      <div className="w-[90%] md:w-[80%] lg:w-[60%] aspect-[3/2] border-8 border-grey-400 grid grid-cols-3 grid-rows-2 bg-white">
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
              className="text-[clamp(0rem,1.2vw,1.2rem)] flex flex-col justify-center items-center border border-gray-400 p-4 text-center"
            >
              <span className="font-bold">Quadrant {index + 1}</span>
              <span className="text-blue-600">🧑‍🤝‍🧑 Passengers: {item.passenger}</span>
              <span className="text-green-600">👨‍✈️ Staff: {item.staff}</span>
              <span className="text-orange-600">🧳 Luggage: {item.luggage}</span>
              <span className="text-red-600">🌡️ Temperature: {item.temperature}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
