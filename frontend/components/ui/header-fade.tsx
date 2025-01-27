"use client"
import { useState, useEffect } from "react";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import Image from "next/image";
import { CustomAlertDialog } from "./alert-dialog";

interface HeaderProps {
  buttonText: string;
  buttonLink: string;
}

export default function HeaderFade({ buttonText, buttonLink }: HeaderProps) {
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
    <header className="fixed top-0 left-0 w-full z-50">
      <div
        className={`transition-all duration-300 ${
          isScrolled ? "bg-gray-400 bg-opacity-10 backdrop-blur-md" : "bg-transparent"
        } h-24`}
      ></div>

      <div className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-2">
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={250} height={42} />
        </div>

        <Link href={buttonLink}>
          <button className="mt-4 px-4 py-2 bg-gray-500 bg-opacity-40 text-white rounded-md hover:bg-gray-600 hover:bg-opacity-60">
          {buttonText}

          </button>
        </Link>
      </div>
    </header>
  );
}

export function HeaderFadeDashboard() {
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
