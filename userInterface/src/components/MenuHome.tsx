import { HomeIcon } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { Button } from "@/components/ui/button";

import { ArrowLeftCircleIcon } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { JSX } from "react";

const menuItems = [
    { label: "Home", isActive: true },
    { label: "Flight info", isActive: false },
    { label: "Map", isActive: false },
    { label: "Report accident", isActive: false },
  ];
  

const footerItems = [
  { title: "Settings", active: false },
  { title: "Privacy Policy", active: false },
];

export const MenuHome = (): JSX.Element => {
  return (
    <div className="bg-white flex flex-row justify-center w-full">
      <div className="bg-white w-[1440px] h-[816px] relative">
        {/* Sidebar */}
        <div className="absolute w-[382px] h-[784px] top-4 left-4">
          <div className="relative w-[368px] h-[784px] bg-[#050023] rounded-[28px]">
            <Button
              variant="default"
              size="icon"
              className="absolute w-[60px] h-[60px] top-2.5 left-2.5 bg-white rounded-[29px] hover:bg-white/90"
            >
              <HomeIcon className="w-12 h-12 text-black" />
            </Button>

            <div className="absolute top-[110px] left-[138px] font-semibold text-white text-4xl">
              Menu
            </div>

            <nav className="absolute top-[200px] left-0 w-full">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className={`px-8 py-3 text-[26px] font-semibold ${
                    item.isActive
                      ? "bg-[#130049] text-white"
                      : "text-[#ffffff80]"
                  } ${item.isActive ? "rounded-[18px] mx-3.5" : ""}`}
                >
                  {item.label}
                </div>
              ))}
            </nav>

            <div className="absolute bottom-8 left-8 w-[300px] flex justify-between items-center">
              <span className="text-[26px] font-light text-[#ffffff80]">
                Settings
              </span>
              <span className="text-lg font-light text-[#ffffff80]">
                Privacy Policy
              </span>
            </div>
          </div>
        </div>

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
            Olivia Mercer
          </span>
          <Avatar className="w-[68px] h-[68px]">
            <AvatarImage
              src="https://c.animaapp.com/fECwvm6S/img/rectangle-12@2x.png"
              alt="Olivia Mercer"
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

export default MenuHome;