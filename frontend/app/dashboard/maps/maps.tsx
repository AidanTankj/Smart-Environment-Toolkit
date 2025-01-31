"use client";

import { useState, useEffect } from "react";

interface QuadrantData {
  passenger: number;
  staff: number;
  luggage: number;
  temperature: number;
}

export default function maps() {

  const [values, setValues] = useState<QuadrantData[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch("/api/get-info/all-visitors-location"); //API here
        const data = await response.json();
        console.log("this is visitors data", data);
        setValues(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="flex justify-center items-center container mx-auto py-10 w-full overflow-hidden">

      <div className="w-[90%] md:w-[80%] lg:w-[60%] aspect-[3/2] border-8 border-grey-400 grid grid-cols-3 grid-rows-2 bg-white">
       
      {values.length === 6 ? (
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
        ) : (
          <div className="col-span-3 row-span-2 flex justify-center items-center">
            <p className="text-lg">Loading data...</p>
          </div>
        )}

      </div>
    </div>
  );
}
