"use client";
import { HomeIcon, Sidebar } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { Button } from "@/components/ui/button";
import SideBar from "@/components/sideBar";
import { useEffect, useState } from "react";

import { ArrowLeftCircleIcon } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { JSX } from "react";

const menuItems = [
    { label: "Home", isActive: true, href: "#"},
    { label: "Flight info", isActive: false, href: "./flight-info"},
    { label: "Map", isActive: false, href: "#" },
    { label: "Report accident", isActive: false, href: "#"},
  ];
  

const footerItems = [
  { title: "Settings", active: false },
  { title: "Privacy Policy", active: false },
];

const isLoggedIn = true;
const activePage = 1;

export  default function MenuHome () {
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
  }, []);

  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <SideBar isLoggedIn={isLoggedIn} activePage={1} />
        {/* Header */}
        <div className="absolute top-[35px] left-[432px] text-[38px]">
          <span className="font-bold text-[#fdbb30]">Newcastle </span>
          <span className="font-medium text-[#fdbb30]">Airport</span>
        </div>

        <div className="absolute top-[155px] left-[432px] text-[#828091] text-[21px]">
          Menu section
        </div>

        {/* User Profile */}
        <div className="absolute top-[25px] right-[16px] flex items-center gap-4">
          <span className="font-medium text-[26px] text-[#050024]">
            {user?.role === "visitor" ? "Visitor" : `${user?.name} ${user?.surname}`}
          </span>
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
        </div>


        {/* Ticket Card */}
        <Card className="absolute w-[500px] h-[510px] top-[190px] left-[404px] rounded-[28px] [background:linear-gradient(180deg,rgba(197,202,233,0.3)_31.47%,rgba(253,187,48,0.3)_87.49%)]">
          <CardContent className="p-7">
            <p className="font-medium text-[21px] text-[#050024]">RyanAir</p>

            <div className="mt-[92px] flex justify-between items-center">
              <div className="text-center">
                <h3 className="text-[52px] font-semibold text-[#050024]">
                  EWK
                </h3>
                <p className="text-2xl text-[#050024]">New York</p>
              </div>

              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <img
                  className="w-[30px] h-[30px]"
                  alt="Plane"
                  src="https://c.animaapp.com/fECwvm6S/img/plane.svg"
                />
              </div>

              <div className="text-center">
                <h3 className="text-[52px] font-semibold text-[#050024]">
                  MAN
                </h3>
                <p className="text-2xl text-[#050024]">Manchester</p>
              </div>
            </div>

            <div className="mt-[50px] flex justify-between items-center">
              <span className="text-2xl text-[#050024]">7:00am</span>
              <span className="text-2xl text-[#050024]">----------</span>
              <span className="text-2xl text-[#050024]">10:08am</span>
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

            <img
              className="mt-[30px] w-[444px] h-[263px]"
              alt="Map"
              src="https://c.animaapp.com/fECwvm6S/img/rectangle-35.svg"
            />

            <div className="mt-[40px] text-[21px] text-[#050024]">
              <span className="underline">Cafe</span> -{" "}
              <span className="underline">Toilet</span> -{" "}
              <span className="underline">Taxi</span> -{" "}
              <span className="underline">Information Desk</span> -{" "}
              <span className="underline">Gate</span>
            </div>

            <h3 className="mt-[20px] font-semibold text-[28px] text-[#050024]">
              Map
            </h3>
          </CardContent>
        </Card>

        {/* Status Cards */}
        <Card className="absolute w-[500px] h-20 top-[720px] left-[404px] bg-[#eeeff8] rounded-[28px]">
          <CardContent className="p-7 flex items-center">
            <span className="font-semibold text-[28px] text-[#050024]">
              Gate: _
            </span>
            <span className="ml-4 text-[20px] text-[#05002480]">
              will appear 4 hours before your flight
            </span>
          </CardContent>
        </Card>

        <Card className="absolute w-[500px] h-20 top-[720px] left-[924px] bg-[#eeeff8] rounded-[28px]">
          <CardContent className="p-7 flex items-center justify-between">
            <span className="font-semibold text-[28px] text-[#050024]">
              Terminal: 7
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