"use client";
import { HomeIcon } from "lucide-react";
import React from "react";
import { Button } from "@/components/ui/button";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

const menuItems = [
  { label: "Home", number: 1, href: "/" },
  { label: "Dashboard", number: 2, href: "./flight-info" },
  { label: "Map", number: 3, href: "./map" },
  { label: "Report accident", number: 4, href: "./report-accident" },
];

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

import SettingsModal from "./SettingsModal";
import { useColorBlindMode } from "../ColorBlindModeContext";


interface SidebarProps {
  activePage: number;
}

interface User {
  role: string;
  device_id?: string;
  name?: string;
  surname?: string;
  flight?: string;
  zoneN?: number;
  passport?: string;
};

const SideBar: React.FC<SidebarProps> = ({ activePage }) => {
  const { colorBlindMode } = useColorBlindMode();
  const [user, setUser] = useState<User | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
  }, []);

  useEffect(() => {
    if (colorBlindMode) {
      document.body.classList.add("color-blind-mode");
    } else {
      document.body.classList.remove("color-blind-mode");
    }
  }, [colorBlindMode]);
  

  return (
    <div className="sticky w-[382px] h-[784px] top-4 left-4">
      <div className={`${colorBlindMode ? "relative w-[368px] h-[784px] bg-[#000F10] rounded-[28px] " :  "relative w-[368px] h-[784px] bg-[#050023] rounded-[28px] "}`}>
        <Link href="/">
          <Button
            variant="default"
            size="icon"
            className="absolute w-[60px] h-[60px] top-2.5 left-2.5 bg-white rounded-[29px] hover:bg-white/90"
          >
            <HomeIcon style={{ width: "20px", height: "20px" }} className="text-black" />
          </Button>
        </Link>

        <div className="absolute top-[110px] left-[138px] font-semibold text-white text-4xl">
          Menu
        </div>

        <nav className="absolute top-[200px] left-0 w-full">
          {menuItems.map((item, index) => (
            // Hide first two items ("Flight Info" and "Map") for visitors
            (user?.role !== "visitor" || index > 1) && (
              <div
                key={item.label}
                className={`px-8 py-3 text-[26px] font-semibold 
              ${Number(item.number) === activePage
                    ? `${colorBlindMode ? "bg-[#fff] text-black" : "bg-[#14004a] text-white"}`
                    : "text-[#ffffff80]"
                  } ${Number(item.number) === activePage ? "rounded-[18px] mx-3.5" : ""}`}
              >
                <Link href={item.href}>{item.label}</Link>
              </div>
            )
          ))}
        </nav>


        <div className="absolute bottom-8 left-8 w-[300px] flex justify-between items-center">

          <SettingsModal/>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <button
                className="text-lg font-light text-[#ffffff80] cursor-pointer"
              >
                Privacy Policy
              </button>
            </DialogTrigger>

            <DialogContent className="w-[960px] h-[700px] bg-white rounded-[28px] p-8 overflow-y-auto">
              <DialogHeader>
                <DialogTitle className="[font-family: 'Gilroy-Bold', Helvetica] text-[#14004a] text-4x1 text-center">
                  Privacy Policy
                </DialogTitle>
              </DialogHeader>
              <div className="mt-8 [font-family: 'Gilroy-Regular', Helvetica] text-[#050024] text-[21px] space-y-4">
                <p>
                  We may collect information about you in a variety of ways. <br />
                  The information we may collect on the Site includes:
                </p>
                {/* Privacy policy content */}
                <p>
                  Personal Data:
                  <br />
                  Personally identifiable information, such as your name, email address, phone number, and demographic information, when you voluntarily provide it to us when registering or using our services.
                </p>
                <p>
                  Location Data:
                  <br />
                  We may collect information about your device's location if you permit it through your device settings. We use this data to provide location-based services such as navigation assistance within the airport, real-time flight updates, and localised promotions.
                </p>
                <p>
                  Usage Data:
                  <br />
                  We may collect information automatically when you visit the Site, including your IP address, browser type, operating system, access times, and pages viewed. We may also collect information about the actions you take when using the Site, such as clicks, scrolling, and search queries.
                </p>
                <p>
                  Cookies and Tracking Technologies:
                  <br />
                  We may use cookies, web beacons, tracking pixels, and other tracking technologies to collect data to improve your experience on our Site.
                </p>
                <p>
                  We use the information we collect for purposes including:
                  <br />
                  Security of Your Information We use administrative, technical, and physical security measures to protect your personal information. While we strive to secure your personal information, please be aware that no security measures are perfect or impenetrable.
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default SideBar;