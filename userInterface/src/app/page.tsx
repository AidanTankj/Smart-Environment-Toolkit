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
import { Separator } from "@/components/ui/separator";
// Define announcement data structure for better maintainability 

interface User {
  role: string;
  device_id?: string;
  name?: string;
  surname?: string;
  flight?: string;
  zoneN?: number;
  passport?: string;
};

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string; // Ensure this is formatted correctly
}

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

  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
    const fetchAnnouncements = async () => {
      try {
        const response = await fetch("/api/announcements");
        const data = await response.json();
        console.log("Fetched announcements:", data); // ✅ Debug log
        setAnnouncements(data);
      } catch (err) {
        setError("Failed to fetch announcements");
        console.error("Error fetching announcements:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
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

  if (loading) return <p>Loading announcements...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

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
          <h3 className="font-medium text-2xl text-[#050024]">
          Announcements
            </h3>
            <div className="mt-[30px] ">
              {announcements.map(({ id, title, content, date }, index) => (
                <React.Fragment key={index}>
                  <div className="px-4 flex justify-between items-start">
                    <div className="flex items-center">
                      <div className="w-2.5 h-2.5  bg-[#050024] rounded-[86px] mr-3" />
                      <p className="font-semibold text-[21px]">{title}</p>
                    </div>
                    <span className={`${colorBlindMode ? "text-black text-[21px] text-right whitespace-nowrap" : "[font-normal text-[#05002480] text-[21px] text-right whitespace-nowrap"}`}> {new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}</span>

                  </div>
                  {index < announcements.length - 1 && (
                    <Separator className="w-full h-px bg-[#05002480] my-[20px]" />
                  )}

                </React.Fragment>
              ))}
            </div>
          </CardContent>
        </Card >

        {/* Map Card */}
        < Card className="absolute w-[500px] h-[510px] top-[190px] left-[924px] bg-[#f6f6f6] rounded-[28px]" >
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
        </Card >

        {/* Status Cards */}
        < Card className="absolute w-[500px] h-20 top-[720px] left-[404px] bg-[#eeeff8] rounded-[28px]" >
          <CardContent className="pt-5 flex items-center justify-between">
            <span className="font-semibold text-[28px] text-[#050024]">
              Temperature in your area:
            </span>
            <span className="ml-4 text-[20px] text-[#05002480]">
              {" "}
              {flight && shouldShowGate(flight.actualTime)
                ? <span className="font-semibold text-[28px] text-[#050024]">23°C</span>
                : "23°C"}
            </span>
          </CardContent>
        </Card >

        <Card className="absolute w-[500px] h-20 top-[720px] left-[924px] bg-[#eeeff8] rounded-[28px]">
          <CardContent className="pt-5 flex items-center justify-between">
            <span className="font-semibold text-[28px] text-[#050024]">
              People in your area:
            </span>
            <span className="font-semibold text-[28px] text-[#050024] underline">
              4
            </span>
          </CardContent>
        </Card>
      </div >
    </div >
  );
};