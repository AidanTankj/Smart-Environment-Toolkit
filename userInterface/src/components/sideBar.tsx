"use client";
import { HomeIcon } from "lucide-react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { Button } from "@/components/ui/button";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const menuItems = [
  { label: "Home", number: 1, href: "/" },
  { label: "Flight info", number: 2, href: "./flight-info" },
  { label: "Map", number: 3, href: "./map" },
  { label: "Report accident", number: 4, href: "./report-accident" },
];


const footerItems = [
  { title: "Settings", active: false },
];

interface SidebarProps {
  activePage: number;
}

const SideBar: React.FC<SidebarProps> = ({activePage }) =>{
  const [user, setUser] = useState<any | null>(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "null");
    setUser(storedUser);
  }, []);
  const pathname = usePathname();

  return (
    <div className="sticky w-[382px] h-[784px] top-4 left-4">
      <div className="relative w-[368px] h-[784px] bg-[#050023] rounded-[28px]">
      <Link href="/">
        <Button
          variant="default"
          size="icon"
          className="absolute w-[60px] h-[60px] top-2.5 left-2.5 bg-white rounded-[29px] hover:bg-white/90"
        >
          <HomeIcon  style={{ width: "20px", height: "20px" }} className="text-black" />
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
                    ? "bg-[#130049] text-white"
                    : "text-[#ffffff80]"
                  } ${Number(item.number) === activePage ? "rounded-[18px] mx-3.5" : ""}`}
              >
                <Link href={item.href}>{item.label}</Link>
              </div>
            )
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
  );
};

export default SideBar;