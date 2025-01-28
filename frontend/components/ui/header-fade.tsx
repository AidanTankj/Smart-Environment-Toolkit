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

interface HeaderProps {
  buttonText: string;
  buttonLink: string;
}

export default function HeaderFade({ isSidebarOpen }: { isSidebarOpen: boolean }) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  React.useEffect(() =>
    {
    console.log("isScrolled state:", isScrolled);
    const handleScroll = () => {
      console.log("Scroll event triggered! ScrollY:", window.scrollY);
      setIsScrolled(window.scrollY > 0);
    };
  
    console.log("Scroll listener added to:", window);
    window.addEventListener("scroll", handleScroll);
  
    return () => {
      console.log("Scroll listener removed.");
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
        } ${ isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-4rem)]"
        }`}
      >
      </div>

      <div
        className={`fixed top-0 flex justify-between items-center px-8 py-2 transition-all duration-300 ${
          isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-4.5rem)]"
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

export function HeaderFadeDashboard() {
  const [isScrolled, setIsScrolled] = useState(true);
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
    <header className="fixed top-0 left-0 w-full z-50">
      <div
        className={`transition-all duration-300 ${
          isScrolled ? "bg-black bg-opacity-10 backdrop-blur-md" : "bg-transparent"
        } h-24`}
      ></div>

      <div className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-2">
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={250} height={42} />
        </div>
        <CustomAlertDialog />
      </div>
    </header>
  );
}
