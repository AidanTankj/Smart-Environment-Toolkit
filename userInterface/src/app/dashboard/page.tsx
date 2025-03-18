"use client";
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useFlightInfo } from "@/hooks/useFlightInfo";

import SideBar from "@/components/sideBar";
import Header from "@/components/header";

import Announcements from "@/components/Announcements";

import dayjs from "dayjs";

const activePage = 2;

export default function FlightInfoPage(){
  

    const [user] = useState(() => {
      if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
      }
    });
  
    const passportNumber = user?.passport || null;
    const { flight, loading} = useFlightInfo(passportNumber);
  
    // Function to check if gate should be displayed
    // function shouldShowGate(departureTime: string) {
    //   const now = dayjs();
    //   const flightTime = dayjs(departureTime);
    //   return flightTime.diff(now, "hour") <= 2; // Show gate if flight is in ≤ 2 hours
    // }
  
    // Format function for 12-hour format with AM/PM
    function formatTime(time: string) {
      return dayjs(time).format("hh:mma"); // Converts to 12-hour format
    }
  
  return (
    // if its loading show spinner/error
    <div className="bg-white flex flex-row justify-center w-full min-h-screen">
      <div className="bg-white w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <SideBar activePage={activePage}/>

        {/* Header */}
        <Header/>

        <Announcements />
        {/* Flight Route Card */}
        {/* <Card className="absolute w-[1020px] h-[612px] top-[190px] left-[404px] rounded-[28px] [background:linear-gradient(180deg,rgba(197,202,233,0.4)_31.47%,rgba(253,187,48,0.4)_87.49%)]">
          <CardContent className="p-7 relative">
            <div className="flex justify-between mb-5">
              <span className="text-[21px] text-[#050024]">{flight ? flight.company : "Loading..."}</span>
              <span className="text-[21px] text-[#050024]">Flight: {flight ? flight.flightN : "Loading..."}</span>
            </div>

            <div className="flex justify-around items-center">
              <div className="text-center">
                <h2 className="text-[52px] font-semibold text-[#050024]">
                  {flight ? flight.originCode : "Loading..."}
                </h2>
                <p className="text-2xl text-[#050024]">{flight ? flight.originCity : "Loading..."}</p>
              </div>

              <Separator
                orientation="vertical"
                className="h-full bg-[#050024]"
              />

              <div className="text-center">
                <h2 className="text-[52px] font-semibold text-[#050024]">
                {flight ? flight.destinationCode : "Loading..."}
                </h2>
                <p className="text-2xl text-[#050024]">{flight ? flight.destinationCity : "Loading..."}</p>
              </div>
            </div>

            <div className="flex justify-between mt-8">
              <div className="space-y-2">
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] mr-10 text-[#050024]">Scheduled:</span>
                  <span className="text-[21px] ml-10  text-[#050024]"> </span>
                  <span className="text-[21px] ml-9  text-[#050024]">{flight ? formatTime(flight.departureTime) : "Loading..."}</span>
                </div>
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] text-[#050024]">Actual:</span>
                  <span className="text-[21px] text-[#050024]">{flight ? formatTime(flight.actualDepartureTime) : "Loading..."}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] mr-10 text-[#050024]">Scheduled:</span>
                  <span className="text-[21px] ml-10  text-[#050024]"> </span>
                  <span className="text-[21px] ml-9 text-[#050024]">{flight ? formatTime(flight.arrivalTime) : "Loading..."}</span>
                </div>
                <div className="flex justify-between gap-20">
                  <span className="text-[21px] text-[#050024]">Estimated:</span>
                  <span className="text-[21px] text-[#050024]">{flight ? formatTime(flight.actualArrivalTime) : "Loading..."}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>        */}
      </div>
    </div>
  );
};
