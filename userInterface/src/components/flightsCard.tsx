"use client";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import SideBar from "@/components/sideBar";
import Header from "@/components/header";

import dayjs from "dayjs";

import { useEffect, useState } from "react";
import { useFlightInfo } from "@/hooks/useFlightInfo";

import { useColorBlindMode } from "../ColorBlindModeContext";


const activePage = 1;

interface User {
  role: string;
  device_id?: string;
  name?: string;
  surname?: string;
  flight?: string;
  zoneN?: number;
  passport?: string;
};

const locations = {
  cafe: { top: "25%", left: "50%" },
  toilet: { top: "25%", left: "78%" },
  infoDesk: { top: "75%", left: "39%" },
  gate: { top: "52%", left: "90%" },
};

export default function MenuHome() {

  const [user, setUser] = useState<User | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const { colorBlindMode } = useColorBlindMode();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
  }, []);

  

  const passportNumber = user?.passport || null;
  const { flight } = useFlightInfo(passportNumber);

  // Function to check if gate should be displayed
  // Use callback
  function shouldShowGate(departureTime: string) {
    const now = dayjs();
    const flightTime = dayjs(departureTime);
    return flightTime.diff(now, "hour") <= 2; // Show gate if flight is in ≤ 2 hours
  }

  // Format function for 12-hour format with AM/PM
  function formatTime(time: string) {
    return dayjs(time).format("hh:mma"); // Converts to 12-hour format
  }

  return (
    <div className="bg-white flex flex-row justify-center w-full h-[816px]">
      <div className="bg-white w-[1440px] h-[816px] relative">

        {/* Sidebar */}
        <SideBar activePage={activePage} />
        {/* Header */} {/* User Profile */}
        <Header />

        <div className="absolute top-[155px] left-[432px] text-[#828091] text-[21px]">
          Menu section
        </div>

        {/* Ticket Card */}
        <Card className={`${colorBlindMode ? "absolute w-[500px] h-[510px] top-[190px] left-[404px] rounded-[28px] bg-[#F2F2F4]" : "absolute w-[500px] h-[510px] top-[190px] left-[404px] rounded-[28px] [background:linear-gradient(180deg,rgba(197,202,233,0.3)_31.47%,rgba(253,187,48,0.3)_87.49%)]"} `}>
          <CardContent className="p-7">
            <p className="font-medium text-[21px] text-[#050024]">{flight ? flight.company : "Loading..."}</p>

            <div className="mt-[92px] flex justify-between items-center">
              <div className="text-center">
                <h3 className="text-[52px] font-semibold text-[#050024]">
                  {flight ? flight.originCode : "Loading..."}
                </h3>
                <p className="text-2xl text-[#050024]">{flight ? flight.originCity : "Loading..."}</p>
              </div>

              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="w-[30px] h-[30px]"
                  alt="Plane"
                  src="https://c.animaapp.com/fECwvm6S/img/plane.svg"
                />
              </div>

              <div className="text-center">
                <h3 className="text-[52px] font-semibold text-[#050024]">
                  {flight ? flight.destinationCode : "Loading..."}
                </h3>
                <p className="text-2xl text-[#050024]">{flight ? flight.destinationCity : "Loading..."}</p>
              </div>
            </div>

            <div className="mt-[50px] flex justify-between items-center">
              <span className="text-2xl text-[#050024]">{flight ? formatTime(flight.departureTime) : "Loading..."}</span>
              <span className="text-2xl text-[#050024]">----------</span>
              <span className="text-2xl text-[#050024]">{flight ? formatTime(flight.arrivalTime) : "Loading..."}</span>
            </div>

            <div className="mt-[30px] text-center">
              <p className="text-[21px] text-[#050024]">1x Small Bag</p>
              <p className="text-[21px] text-[#050024]">1x Luggage</p>
            </div>

            <h3 className="mt-[20px] font-semibold text-[28px] text-[#050024]">
              Your ticket
            </h3>
          </CardContent>
        </Card>

        {/* Map Card */}
        <Card className="absolute w-[500px] h-[510px] top-[190px] left-[924px] bg-[#f6f6f6] rounded-[28px]">
          <CardContent className="p-7">
            <h3 className="font-medium text-2xl text-[#050024]">
              Find nearest
            </h3>
            <div className="relative w-full p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="mt-[30px] w-[444px] h-[263px]"
                alt="Map"
                src="/airport-map.png"
              />

              {/* Adding Pinpoints */}
              {Object.entries(locations).map(([key, position]) => (
                <div
                  key={key}
                  className={`absolute w-5 h-5 rounded-full cursor-pointer transition-all ${selectedLocation === key ? "bg-red-500 scale-150" : "bg-[#C5CAE9]"
                    }`}
                  style={{
                    top: position.top,
                    left: position.left,
                    transform: "translate(-50%, -50%)",
                  }}
                ></div>
              ))}
            </div>
            <div className="mt-[20px] text-[25px] text-[#050024]">
            {Object.keys(locations).map((loc) => (
              <button key={loc} onClick={() => setSelectedLocation(loc)}>
                 {" - "}<span className="underline">{loc.charAt(0).toUpperCase() + loc.slice(1)}</span> {" - "}
              </button>
            ))}
            </div>

            <h3 className="mt-[20px] font-semibold text-[28px] text-[#050024]">
              Map
            </h3>
          </CardContent>
        </Card>

        {/* Status Cards */}
        <Card className="absolute w-[500px] h-20 top-[720px] left-[404px] bg-[#eeeff8] rounded-[28px]">
          <CardContent className="pt-5 flex items-center">
            <span className="font-semibold text-[28px] text-[#050024]">
              Gate: _
            </span>
            <span className="ml-4 text-[20px] text-[#05002480]">
              {" "}
              {flight && shouldShowGate(flight.actualTime)
                ? <span className="font-semibold text-[28px] text-[#050024]">{flight.gateN}</span>
                : "Will appear 2 hours before your flight"}
            </span>
          </CardContent>
        </Card>

        <Card className="absolute w-[500px] h-20 top-[720px] left-[924px] bg-[#eeeff8] rounded-[28px]">
          <CardContent className="pt-5 flex items-center justify-between">
            <span className="font-semibold text-[28px] text-[#050024]">
              Terminal: {flight ? flight.terminalN : "Loading..."}
            </span>
            <span className="text-[21px] text-[#05002480] underline">
              find on the map
            </span>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};