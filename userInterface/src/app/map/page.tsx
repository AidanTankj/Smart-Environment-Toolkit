"use client";
import { Button } from "@/components/ui/button";
import React, { useEffect, useState } from "react";
import Image from "next/image";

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
}

const zones = ["1", "2", "3", "4", "5", "6"];

export default function MapPage() {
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

        <div className="w-screen justify-center items-center overflow-auto">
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
                <RoomMap key={zone} zoneN={zone} />
              ))}
            </div>
          </div>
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
