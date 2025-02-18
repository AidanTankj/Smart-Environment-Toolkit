"use client";
import { useState, useEffect } from "react";
import logo from "@/components/Aiport Logo6.svg";
import Link from "next/link";
import Image from "next/image";
import { CustomAlertDialog, EmergencyAlertDialog } from "./alert-dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ProfileForm4 } from "./form";
import React from "react";


import { useClickAway } from "react-use";
import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Squash as Hamburger } from "hamburger-react";
import { routes } from "@/app/hamburgerMenu/routes";  


export const NavMobile = () => {
  const [isOpen, setOpen] = useState(false);
  const ref = useRef(null);

  useClickAway(ref, () => setOpen(false));

  return (
    <div ref={ref} className="lg:hidden ">
      <Hamburger toggled={isOpen} size={20} toggle={setOpen} color="white"/>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="fixed left-0 shadow-4xl right-0 top-[3.5rem] p-5 bg-neutral-950 border-10 border-b-white/20"
          >
            <ul className="grid gap-2">
              {routes.map((route, idx) => {

                return (
                  <motion.li
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: 0.1 + idx / 10,
                    }}
                    key={route.title}
                    className="w-full p-[0.08rem] rounded-xl bg-gradient-to-tr from-neutral-800 via-neutral-950 to-neutral-700"
                  >
                    <a
                      onClick={() => setOpen((prev) => !prev)}
                      className={
                        "flex items-center justify-between w-full p-5 rounded-xl bg-gray"
                      }
                      href={route.href}
                    >
                      <span className="flex gap-1 text-lg text-white ">{route.title}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>
            <CustomAlertDialog />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};



export function HeaderFade({
  isSidebarOpen,
  noSidebar,
}: {
  isSidebarOpen: boolean;
  noSidebar: string;
}) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  React.useEffect(() => {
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
      "
    >
      <div
        className={`fixed transition-all duration-300 h-24 ${isScrolled
            ? "bg-gray-400 bg-opacity-10 backdrop-blur-md"
            : "bg-transparent"
          } ${isSidebarOpen ? "w-[calc(100%-16rem)]" : noSidebar}`}
      ></div>

      <div
        className={`fixed top-0 flex justify-between items-center px-8 py-2 transition-all duration-300 ${isSidebarOpen ? "w-[calc(100%-16rem)]" : noSidebar
          }`}
      >
        {/* Left: Logo */}
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={250} height={42} />
        </div>


        
      {/*   <Sheet>
          <SheetTrigger className="mt-4 px-4 py-2 bg-gray-500 bg-opacity-40 text-white rounded-md hover:bg-gray-600 hover:bg-opacity-60">
            Staff Login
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
        </Sheet> */}
      </div>
    </header>
  );
}

export function HeaderFadeDashboard({
  isSidebarOpen,
}: {
  isSidebarOpen: boolean;
}) {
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
      className="w-full fixed top-0 z-50 transition-all duration-300 ">

      <div
        className={`fixed transition-all left-[calc(7.2rem)] max-lg:left-0 duration-300 h-24 ${
          isScrolled ? "bg-gray-400 bg-opacity-10 backdrop-blur-md" : "bg-transparent"
        } ${ isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-7.2rem)]"
        } max-lg:w-full `}
      >
      </div>

      <div
        className={`fixed top-0 flex justify-between left-[calc(7.2rem)] max-lg:left-0 items-center px-8 py-2 transition-all duration-300 ${
          isSidebarOpen ? "w-[calc(100%-16rem)]" :"w-[calc(100%-7.2rem)]"
        } max-lg:w-full `}
      >
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={250} height={42} />
        </div>
        <div className="flex space-x-8"> 
          <EmergencyAlertDialog />
          <CustomAlertDialog />
        </div>
        <NavMobile/>
      </div>
    </header>
  );
}
