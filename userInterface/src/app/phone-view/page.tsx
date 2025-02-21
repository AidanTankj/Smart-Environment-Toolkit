"use client";
import { ArrowRight, Menu, Plane as PlaneIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import dayjs from "dayjs";
import { useFlightInfo } from "@/hooks/useFlightInfo";
import RoomMap from "../map/devicemarkers";

interface User {
  role: string;
  device_id?: string;
  name?: string;
  surname?: string;
  flight?: string;
  zoneN?: number;
  passport?: string;
};

const zones = ["1", "2", "3", "4", "5", "6"];


export default function PhoneView() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
  }, []);

  const passportNumber = user?.passport || null;
  const { flight} = useFlightInfo(passportNumber);

  useEffect(() => {
    async function fetchUser() {
      const storedUser = JSON.parse(localStorage.getItem("user") || "null");

      if (!storedUser?.device_id) {
        console.error("No valid user found in localStorage.");
        return;
      }

      try {
        // Fetch latest user role from Supabase
        const response = await fetch(`/api/qr-login?device_id=${storedUser.device_id}`);
        const updatedUser = await response.json();

        if (updatedUser && updatedUser.role) {
          setUser(updatedUser); // ✅ Update state
          localStorage.setItem("user", JSON.stringify(updatedUser)); // ✅ Update localStorage
          console.log("Updated user in localStorage:", updatedUser);
        }
      } catch (error) {
        console.error("Error fetching user role:", error);
      }
    }

    fetchUser(); // Fetch immediately
    const interval = setInterval(fetchUser, 5000); // ✅ Check for role updates every 5s

    return () => clearInterval(interval);
  }, []); // Remove dependency on user?.role


  // Function to check if gate should be displayed
  // function shouldShowGate(departureTime: string) {
  //   const now = dayjs();
  //   const flightTime = dayjs(departureTime);
  //   return flightTime.diff(now, "hour") <= 2; // ✅ Show gate if flight is in ≤ 2 hours
  // }

  // Format function for 12-hour format with AM/PM
  function formatTime(time: string) {
    return dayjs(time).format("hh:mma"); // Converts to 12-hour format
  }

  const [issueDate, setIncidentDate] = useState("");
  const [issueType, setIssueType] = useState("");
  const [issueDesc, setIssueDesc] = useState("");

  const [trackedPersons, setTrackedPersons] = useState<string[]>([]);
    const [showInput, setShowInput] = useState(false);
    const [newDeviceId, setNewDeviceId] = useState("");
  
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
    
  const handleSetCurrentDate = () => {
    const now = new Date();
    const formattedDate = now.toLocaleString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
    setIncidentDate(formattedDate);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!issueDate || !issueType || !issueDesc) {
      alert("Please fill all fields");
      return;
    }

    try {
      // Convert the date to the correct format manually
      const [datePart, timePart] = issueDate.split(", ");
      const [day, month, year] = datePart.split("/");
      const formattedDate = `${year}-${month}-${day}T${timePart}`;

      const response = await fetch("/api/submit-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          issueDate: formattedDate,
          issueType,
          issueDesc,
          zoneN: 1,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Issue submitted successfully!");
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      alert(`Error: ${error}`);
    }
  };

  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white overflow-hidden w-[393px] h-[2575px] relative">
        {/* Header Section */}
        <div className="flex justify-between items-center mt-[30px] mx-4">
          <Avatar className="w-[68px] h-[68px]">
            <AvatarImage
              src={
                user?.role === "visitor"
                  ? "https://ui-avatars.com/api/?name=User&background=random"
                  // Use a generic visitor avatar
                  : "https://c.animaapp.com/fECwvm6S/img/rectangle-12@2x.png"
              }
              alt={user?.role === "visitor" ? "Visitor Avatar" : `${user?.name} ${user?.surname}`}
            />
          </Avatar>
          <Button
            variant="default"
            size="icon"
            className="w-14 h-14 bg-[#14004a] rounded-full"
          >
            <Menu className="h-6 w-6 text-white" />
          </Button>
        </div>

        <div className="mt-[30px] mx-4">
          <h1 className="[font-family:'Gilroy-Medium',Helvetica] text-4xl text-[#050024]">
            Enjoy your flight,<br/> {user?.role === "visitor" ? "Visitor" : `${user?.name} ${user?.surname}`}!
          </h1>
          <p className="mt-[25px] text-[17px] text-[#050024]">
            That is the time to pack your<br /> stuff, your flight is in
            <span className="font-medium"> 7 days</span>!
          </p>
        </div>
        
        {/* Ticket Card */}
        {user?.role === "visitor" ? null :       
        <Card className="mx-4 mt-[25px] h-[368px] rounded-[28px] [background:linear-gradient(180deg,rgba(253,187,48,0.3)_0%,rgba(197,202,233,0.3)_50%,rgba(253,187,48,0.3)_83.53%)]">
          <CardContent className="relative pt-16">
            <div className="flex justify-between items-center px-[23px]">
              <div className="text-center">
                <div className="text-[32px] font-semibold">{flight ? flight.originCode : "Loading..."}</div>
                <div className="text-[17px] text-left">{flight ? flight.originCity : "Loading..."}</div>
              </div>

              <div className="bg-white rounded-full m-5 p-2">
                <PlaneIcon className="h-4 w-4" />
              </div>

              <div className="text-right">
                <div className="text-[32px] font-semibold">{flight ? flight.destinationCode : "Loading..."}</div>
                <div className="text-[17px]">{flight ? flight.destinationCity : "Loading..."}</div>
              </div>

            </div>

            <div className="flex justify-between items-center mt-[35px] px-[23px]">
              <div className="text-[17px]">{flight ? formatTime(flight.departureTime) : "Loading..."}</div>
              <span className="text-lg text-[#050024]">----------</span>
              <div className=" text-[17px]">{flight ? formatTime(flight.arrivalTime) : "Loading..."}</div>
            </div>

            <div className="mt-[35px] text-center">
              <p className="text-[17px] text-[#050024]">1x Small Bag</p>
              <p className="text-[17px] text-[#050024]">1x Luggage</p>
            </div>

            <div className="flex justify-between items-center mt-[20px] ">
              <h3 className="font-semibold text-[23px] text-[#050024]">
                Your ticket
              </h3>
              <p className="font-medium text-[17px] text-[#050024]">{flight ? flight.company : "Loading..."}</p>
            </div>

          </CardContent>
        </Card>}


        {/* Direction Section */}
        <div className="mt-[25px] mx-4">

          <div className="flex justify-between items-center">
            <h2 className="text-[28px] font-medium">Direction</h2>
            <Button variant="ghost" className="text-[#05002480]">
              Find on the map
            </Button>
          </div>

          <div className="mt-4 h-60 bg-[url(/terminal.png)] bg-cover">
            <div className="flex justify-between items-end h-full pb-5">
              <div className=" ml-5 text-white text-[23px] ">
                <span>Terminal: </span>
                <span className="font-semibold underline">{flight ? flight.terminalN : "Loading..."}</span> </div>
              <div className="mr-5 text-white text-[23px] ">
                <span>Gate: </span>
                <span className="font-semibold underline">{flight ? flight.gateN : "Loading..."}</span> </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
  
        <div className=" mt-[25px] mx-4 overflow-auto">
          <h2 className="text-[28px] font-medium">Map</h2>
          <div
            className="relative h-[368px] max-lg:w-[852px] max-lg:mx-auto ml-[calc(6.3rem)] w-[calc(100%-12rem)] border-2 border-red-500"
            style={{}}
          >
            {/* Map */}
            <img
              src="/airport-map.png"
              alt="Landscape Image"
              width={3400}
              height={1396}
              className="object-cover w-full h-full border-2 border-blue-500"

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

        {/* Search Section */}
        <div className="mt-[12px] mx-4 space-y-4">
          <Input
            placeholder="What are you searching for?"
            className="h-14 bg-[#efefef] rounded-[97px]"
          />
          <div className="flex flex-wrap gap-2">
            {["Information desk", "Taxi", "Toilet", "Cafe"].map((item) => (<Button
              key={item}
              variant="secondary"
              className="h-11 w-[126px] bg-[#£7£7£7] rounded-[125px]"
            >
              {item}
            </Button>
            ))}
          </div>
        </div>

        {/* Report Section */}
        <form 
          className="mt-[45px] px-4 rounded-[25px] bg-[#eeeff8] p-4"
          onSubmit={handleSubmit}
          >
          <h2 className="text-[28px] font-medium mb-6">
            Report an Issue Anonymously & Securely
          </h2>
          <p className="text-[17px] text-[#05002480] mb-8">
            If you have observed any issue that requires immediate attention, please use this Hotline Report to alert us.
          </p>
          <div className="space-y-4">
            <div className="relative">
              <Input
                value={issueDate}
                onChange={(e) => setIncidentDate(e.target.value)}
                placeholder="Date and time of Incident"
                className="rounded-l-[1000px] rounded-r-[1000px] pl-5 bg-[#fff] h-14 "
              />
              <button
                className=" text-white absolute right-0 top-0 h-14 w-[102px] rounded-l-[1000px] bg-[#14004a] rounded-r-[1000px]"
                onClick={handleSetCurrentDate}
                type="button"
              >
                Now
              </button>
            </div>

            {/* Incident Report Section */}
            <Select onValueChange={(value) => setIssueType(value)}>
              <SelectTrigger className="h-14 pl-5 bg-[#fff] rounded-l-[1000px] rounded-r-[1000px]">
                <SelectValue placeholder="Choose the type of Incident" />
              </SelectTrigger>
              <SelectContent >
                <SelectItem value="Fire alert">Fire alert</SelectItem>
                <SelectItem value="Life threat">Life threat</SelectItem>
                <SelectItem value="Service needed">Service needed</SelectItem>
              </SelectContent>
            </Select>

            <Textarea
              placeholder="Describe the situation in details"
              value={issueDesc}
              onChange={(e) => setIssueDesc(e.target.value)}
              className="rounded-l-[28px] rounded-r-[28px] pl-5 pt-5 bg-[#fff] h-[215px] resize-none"
            />

            <Button type="submit" className="mt-12 h-[52px] w-[148px] bg-[#14004a] rounded-[17px]">
              Report
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>

            <p className="mt-12 text-[17px] text-[#05002480]">
              Your reports help maintain a secure and efficient airport environment.
            </p>

            <div className="mt-16">
              <div className="text-2xl">
                <span className="font-bold text-[#fdbb30]">Newcastle </span>
                <span className="font-medium text-[#fdbb30]">Airport</span>
                <span className="text-sm align-top ml-1 text-[#fdbb30]">®</span>
              </div>
              <div className="text-[17px] text-[#05002480]">Privacy Policy</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
