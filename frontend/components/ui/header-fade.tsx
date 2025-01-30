"use client"
import { useState, useEffect } from "react";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import Image from "next/image";
import { CustomAlertDialog } from "./alert-dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ProfileForm4 } from "./form";
import React from "react";
import { Nosifer } from "next/font/google";

interface HeaderProps {
  buttonText: string;
  buttonLink: string;
}

export default function HeaderFade({ isSidebarOpen, noSidebar }: { isSidebarOpen: boolean; noSidebar: String }) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  React.useEffect(() =>
    {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
  
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    
    <header
      className="fixed top-0 z-50 transition-all duration-300 
      ">

      <div
        className={`fixed transition-all duration-300 h-24 ${
          isScrolled ? "bg-gray-400 bg-opacity-10 backdrop-blur-md" : "bg-transparent"
        } ${ isSidebarOpen ? "w-[calc(100%-16rem)]" : noSidebar
        }`}
      >
      </div>

      <div
        className={`fixed top-0 flex justify-between items-center px-8 py-2 transition-all duration-300 ${
          isSidebarOpen ? "w-[calc(100%-16rem)]" : noSidebar
        }`}
      >
        {/* Left: Logo */}
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={250} height={42} />
        </div>



        <Sheet>
          <SheetTrigger>        
            <button className="mt-4 px-4 py-2 bg-gray-500 bg-opacity-40 text-white rounded-md hover:bg-gray-600 hover:bg-opacity-60">
            Staff Login
            </button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Staff Login</SheetTitle>
              <SheetDescription>
                Please enter your login details.
              </SheetDescription>
              <ProfileForm4 />
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function HeaderFadeDashboard({ isSidebarOpen}: { isSidebarOpen: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true); 
      } else {
        setIsScrolled(false); 
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className="fixed top-0 z-50 transition-all duration-300 
      ">

      <div
        className={`fixed transition-all duration-300 h-24 ${
          isScrolled ? "bg-gray-400 bg-opacity-10 backdrop-blur-md" : "bg-transparent"
        } ${ isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-4.8rem)]"
        }`}
      >
      </div>

      <div
        className={`fixed top-0 flex justify-between items-center px-8 py-2 transition-all duration-300 ${
          isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-4.8rem)]"
        }`}
      >
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={250} height={42} />
        </div>

        <CustomAlertDialog />

      </div>
    </header>
  );
}
