"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import Image from "next/image";

import SideBar from "@/components/sideBar";
import RoomMap from "./devicemarkers";
import Header from "@/components/header";

import { useActiveEnvironment } from "@/hooks/interface";

import { useColorBlindMode } from "../../ColorBlindModeContext";
//import { Environment } from "../types/environment"; // Import the Environment type

interface User {
  role: string;
  device_id?: string;
  name?: string;
  surname?: string;
  flight?: string;
  zoneN?: number;
  passport?: string;
}

//const zones = ["1", "2", "3", "4", "5", "6"];

export default function MapPage() {
  const [trackedPersons, setTrackedPersons] = useState<string[]>([]);
  const [showInput, setShowInput] = useState(false);
  const [newDeviceId, setNewDeviceId] = useState("");

  
  const { environment, loading, error } = useActiveEnvironment();
  const { colorBlindMode } = useColorBlindMode();
  const zones = environment?.zone_names || [];
  
  const handleAddPersonClick = () => {
    setShowInput(true);
  };

  const handleTrackPerson = () => {
    if (newDeviceId.trim() === "") {
      alert("Please enter a valid Device ID.");
      return;
    }

    setTrackedPersons((prev) => [...prev, newDeviceId]);
    setNewDeviceId(""); // Clear input field
    setShowInput(false); // Hide input field after submission
  };
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;  
  return (
    <div className="bg-white flex flex-row justify-center w-full min-h-screen">
      <div className="w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <SideBar activePage={3} />
        <Header />
        {/* Main Content */}
        <div className="absolute top-[35px] left-[432px]">
          <p className="mt-[82px] text-[21px] text-[#00000080]">{environment?.name}  Map</p>
        </div>

        <div className="absolute top-[190px] left-[310px] w-[1250px] overflow-auto">
          <div
            className="relative max-lg:w-[852px] max-lg:mx-auto ml-[calc(6.3rem)] w-[calc(100%-12rem)] border-2 border-red-500"
            style={{}}
          >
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
            {/* RoomMap Components for Each Zone */}
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 w-full h-full border-2 border-green-500">
              {zones.map((zone) => (
                <RoomMap
                  key={zone}
                  zoneN={zone}
                  trackedPersons={trackedPersons}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute bottom-16 left-[404px] flex space-x-[522px]">
          {/* Add Person Button */}
          {!showInput ? (
            <Button
              variant="default"
              className={`${colorBlindMode ? "w-[248px] h-[75px] bg-[#031618]  rounded-[28px] text-[26px] font-semibold text-white" : "w-[248px] h-[75px] bg-[#14004a] rounded-[28px] text-white text-[26px] font-semibold" }`}
              onClick={handleAddPersonClick}
            >
              Add person
            </Button>
          ) : (
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Enter Device ID"
                value={newDeviceId}
                onChange={(e) => setNewDeviceId(e.target.value)}
                className="pl-2 w-58 h-[60px] bg-[#f3f3f3] rounded-l-[14px]"
              />
              <Button
                variant="default"
                className={`${colorBlindMode ? "w-24 h-[60px] bg-[#031618]  rounded-r-[14px] text-white" : "w-24 h-[60px] bg-[#14004a]  rounded-r-[14px] text-white" }`}
                onClick={handleTrackPerson}
              >
                Connect
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
