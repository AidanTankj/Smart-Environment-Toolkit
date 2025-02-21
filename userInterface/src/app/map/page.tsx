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

        <div
          className="relative w-full md:w-[90%] lg:w-[80%] max-w-full bg-[url('/airport-map.png')] bg-cover border-5 border-gray-400"
          style={{
            aspectRatio: "2.4 / 1",
            height: "auto",
          }}
        >
          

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