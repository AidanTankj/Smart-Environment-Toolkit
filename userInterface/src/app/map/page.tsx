"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";

import SideBar from "@/components/sideBar";
import RoomMap from "./devicemarkers";
import Header from "@/components/header";

interface User {
  role: string;
  device_id?: string;
  name?: string;
  surname?: string;
  flight?: string;
  zoneN?: number;
  passport?: string;
};

export default function MapPage() {
  //const [extraPeople, setExtraPeople] = useState<any[]>([]);

  //const [extraPeople] = useState<User[]>([]);
  //const [luggage, setLuggage] = useState<any[]>([]);
  // const [showAddPersonModal, setShowAddPersonModal] = useState(false);
  // const [showAddLuggageModal, setShowAddLuggageModal] = useState(false);
  // const [newPersonId, setNewPersonId] = useState("");
  // const [newLuggageId, setNewLuggageId] = useState("");

  const [user, setUser] = useState<User | null>(null);

  // Load user only once from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    if (storedUser) {
      setUser(storedUser);
    } else {
      console.error("No logged-in user found in localStorage.");
    }
  }, []);

  useEffect(() => {
    if (!user || !user.device_id) return;

    async function fetchData() {
      try {
        const device_id = 1;

        // Fetch user location
        const response = await fetch(`/api/map-update?device_id=${device_id}`);
        const userLocation = await response.json();

        if (userLocation) {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          setUser((prev: any) => {
            const updatedUser = {
              ...prev,
              zone: userLocation.zoneN || "Unknown",
            };
            console.log("Updated user state:", updatedUser);
            return updatedUser;
          });
        }

        // Fetch luggage data
        const luggageData = await fetch(`/api/luggage-update?device_id=${device_id}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });

        const luggageResponse = await luggageData.json();
        if (Array.isArray(luggageResponse.luggage)) {
          //setLuggage(luggageResponse.luggage);
        } else {
          console.error("Invalid luggage data format:", luggageResponse);
        }
      } catch (err) {
        console.error("Database fetch error:", err);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 5000); // Reduce frequency to every 5s
    return () => clearInterval(interval);
  }, [user?.device_id]); // Dependency only on user.device_id


  return (
    <div className="bg-white flex flex-row justify-center w-full min-h-screen">
      <div className="w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <SideBar activePage={3} />
        <Header />
        {/* Main Content */}
        <div className="absolute top-[35px] left-[432px]">
          <p className="mt-[82px] text-[21px] text-[#00000080]">Airport Map</p>
        </div>

        {/* <div
          className="absolute w-[1020px] h-[515px] top-[190px] left-[404px] bg-[url('/airport-map.png')] bg-cover border-5 border-gray-400"
          style={{
            aspectRatio: "2.4 / 1",
            height: "auto",
          }}
        >
          <div className="grid grid-cols-3 grid-rows-2 w-full h-full">
           <div
                  key={fetchedData.passenger.picoId}
                  className="text-[clamp(0rem,1.2vw,1.2rem)] flex flex-col justify-center items-center p-4 text-center"
                >
                  <span className="font-bold">Zone {fetchedData.passenger.zoneN}</span>
                  <RoomMap user={fetchedData.passenger} />
                </div>
          </div>
        </div> */}

        <div
          className="relative w-full md:w-[90%] lg:w-[80%] max-w-full bg-[url('/airport-map.png')] bg-cover border-5 border-gray-400"
          style={{
            aspectRatio: "2.4 / 1",
            height: "auto",
          }}
        >
          <RoomMap /> {/* change to luggage! */}

        </div>

        {/* Action Buttons */}
        <div className="absolute bottom-16 left-[404px] flex space-x-[522px]">
          <Button
            variant="secondary"
            className="w-[248px] h-[75px] bg-[#eeeff8] rounded-[28px] text-[#050024] text-[26px] font-semibold"
          >
            Add luggage
          </Button>
          <Button
            variant="default"
            className="w-[248px] h-[75px] bg-[#14004a] rounded-[28px] text-white text-[26px] font-semibold"
          >
            Add person
          </Button>
        </div>
      </div>
    </div>
  );
}