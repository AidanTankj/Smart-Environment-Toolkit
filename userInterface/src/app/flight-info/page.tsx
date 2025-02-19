"use client";
import React, { JSX, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useFlightInfo } from "@/hooks/useFlightInfo";

import SideBar from "@/components/sideBar";
import Header from "@/components/header";

import dayjs from "dayjs";

const activePage = 2;

export default function FlightInfoPage(){
  const [user, setUser] = useState<any | null>(null);
  
    useEffect(() => {
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      setUser(storedUser);
    }, []);
  
    const passportNumber = user?.passport || null;
    const { flight, loading, error } = useFlightInfo(passportNumber);
  
    // Function to check if gate should be displayed
    function shouldShowGate(departureTime: string) {
      const now = dayjs();
      const flightTime = dayjs(departureTime);
      return flightTime.diff(now, "hour") <= 2; // ✅ Show gate if flight is in ≤ 2 hours
    }
  
    // Format function for 12-hour format with AM/PM
    function formatTime(time: string) {
      return dayjs(time).format("hh:mma"); // Converts to 12-hour format
    }
  
  return (
    <div className="bg-white flex flex-row justify-center w-full min-h-screen">
      <div className="bg-white w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <SideBar activePage={activePage}/>

        {/* Header */}
        <Header/>

        <div className="absolute top-[155px] left-[432px] text-[21px] text-[#00000080]">
          Flight details:
        </div>

        {/* Flight Route Card */}
        <Card className="absolute w-[1020px] h-[318px] top-[190px] left-[404px] rounded-[28px] [background:linear-gradient(180deg,rgba(197,202,233,0.4)_31.47%,rgba(253,187,48,0.4)_87.49%)]">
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
        </Card>

        {/* Gate Info Card */}
        <Card className="absolute w-[500px] h-[272px] top-[528px] left-[404px] bg-[#eeeff8] rounded-[28px]">
          <CardContent className="p-7 relative">
            <div className="space-y-2">
              <div className="text-[21px] text-[#050024]">Terminal:</div>
              <div className="text-[21px] font-semibold text-[#050024]">{flight ? flight.terminalN : "Loading..."}</div>
            </div>

            <div className="text-2xl font-semibold text-[#050024] text-center m-8">
              Gate: {flight ? flight.gateN : "Loading..."}
            </div>

            <div className="relative bottom-7 space-y-2">
              <div className="flex justify-between">
                <span className="text-[21px] font-medium text-[#050024]">
                  Gate Opens:
                </span>
                <span className="text-[21px] font-semibold text-[#050024]">
                  {flight ? formatTime(flight.gateOpenTime) : "Loading..."}  
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[21px] font-medium text-[#050024]">
                  Closes:
                </span>
                <span className="text-[21px] font-semibold text-[#050024]">
                  {flight ? formatTime(flight.gateCloseTime) : "Loading..."}  
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Flight Details Card */}
        <Card className="absolute w-[500px] h-[272px] top-[528px] left-[924px] bg-[#feebc180] rounded-[28px]">
          <CardContent className="p-7 space-y-4">
            <div>
              <div className="text-[21px] font-medium text-[#050024]">
                Flight distance:
              </div>
              <div className="text-[21px] font-semibold text-[#050024]">
              {flight ? flight.flightDistance.toLocaleString() : "Loading..."}   km
              </div>
            </div>

            <div>
              <div className="text-[21px] font-medium text-[#050024]">
                Average flight time:
              </div>
              <div className="text-[21px] font-semibold text-[#050024]">
              {flight ? flight.flightDuration : "Loading..."} hours
              </div>
            </div>

            <div>
              <div className="text-[21px] font-medium text-[#050024]">
                Baggage
              </div>
              <div className="text-[21px] font-semibold text-[#050024]">
                1x Small Bag 1x Luggage
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
