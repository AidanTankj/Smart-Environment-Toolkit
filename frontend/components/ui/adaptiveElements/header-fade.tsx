"use client";
import { useState, useEffect } from "react";
import logo from "@/components/Aiport Logo6.svg";
import Image from "next/image";
import { CustomAlertDialog, EmergencyAlertDialog } from "../alert-dialog";
import React from "react";

import { useClickAway } from "react-use";
import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Squash as Hamburger } from "hamburger-react";
import { routes } from "@/app/airport/components/routes";
import { LogOut, SquareArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { DEFAULT_CONFIG, useConfig } from "@/lib/config";
import { EnvironmentSelector } from "./environment-selector";
import { toast } from "sonner";

interface NavMobileProps {
  setSelectedSection: (section: string) => void;
  selectedSection: string;
}


export const NavMobile: React.FC<NavMobileProps> = ({
  setSelectedSection,
  selectedSection,
}) => {
  const [isOpen, setOpen] = useState(false);
  const ref = useRef(null);
  const router = useRouter(); // Use useRouter
  const { config } = useConfig();
  const [loadingTimeout, setLoadingTimeout] = useState<boolean>(false);

  useEffect(() => {
    if (!config || !config.name) {
      const timeoutId = setTimeout(() => {
        setLoadingTimeout(true);
      }, 7000);

      return () => clearTimeout(timeoutId);
    }
  }, [config]);

  useEffect(() => {
    if (loadingTimeout && (!config || !config.name)) {
      toast.warning("Default configuration loaded.");
    }
  }, [loadingTimeout, config]);

  const name =
    config && config.name && !loadingTimeout
      ? config.name
      : DEFAULT_CONFIG.name;

  if (!config || (!config.name && !loadingTimeout)) {
    return (
      <div className="rounded border bg-white text-black p-4 h-14">
        Loading...
      </div>
    );
  }

  useClickAway(ref, () => setOpen(false));

  const logout = () => {
    // Replace logic
    console.log("User logged out");
    router.push("/");
  };


  
  return (
    <div ref={ref} className="lg:hidden mt-5">
      <Hamburger toggled={isOpen} size={20} toggle={setOpen} color="white" />
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 backdrop-blur-xl bg-black/50 z-50"
          >
            <button
              onClick={() => setOpen(false)}
              className="fixed top-4 right-9 p-2 text-white text-[clamp(2.4rem,6vw,3rem)] z-50 hover:text-gray-600"
            >
              &times;
            </button>

            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed left-[5%] right-0 top-[13%] p-5 z-50"
            >
              <p className="relative text-[clamp(1.2rem,8vw,3rem)] text-white left-[-1%] mb-7">
                <span className="text-yellow-400 font-bold">{name} </span>
                <sup>®</sup>
              </p>

              <ul className="grid gap-2.5">
                {routes.map((route, idx) => (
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
                    className="flex items-center justify-between"
                  >
                    <a
                      onClick={() => {
                        setSelectedSection(route.page);
                        selectedSection === route.page;
                        setOpen((prev) => !prev);
                      }}
                      className="flex items-center justify-between"
                      href={"#"}
                    >
                      <span className="flex items-center gap-2 text-[clamp(1.5rem,5vw,1.8rem)] text-white">
                        {route.icon && <route.icon size={24} />}
                        {route.title}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 0.1 + routes.length / 10, // Adjust delay
                }}
                className="flex items-center justify-between px-2 mt-2 rounded-lg border-white bg-white"
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
              >
                <span className="flex text-red-500 items-center gap-2 text-[clamp(1.5rem,5vw,1.8rem)] underline">
                  <LogOut size={24} />
                  Logout
                </span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export function HeaderFadeDashboard({
  isSidebarOpen,
  selectedSection,
  setSelectedSection,
}: {
  isSidebarOpen: boolean;
  selectedSection: string;
  setSelectedSection: (section: string) => void;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { config } = useConfig();
  const [loadingTimeout, setLoadingTimeout] = useState(false);
  const router = useRouter(); // If using Next.js app router

  const handleClick = () => {
    router.back(); // Or router.push('/previous-page') with Next.js
  };
  
  // ✅ Unconditionally call the timeout effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoadingTimeout(true);
    }, 7000);

    return () => clearTimeout(timeoutId);
  }, []); // Removed dependency on `config`, it should always run.

    const highlightColor =
    config?.highlightColor && !loadingTimeout ? config.highlightColor : DEFAULT_CONFIG.highlightColor;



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
    <header className="w-full fixed top-0 z-20 transition-all duration-300 ">
      <div
        className={`fixed transition-all left-[calc(0rem)] max-lg:left-0 z-0 duration-300 h-24 ${isScrolled
            ? "bg-black bg-opacity-60 backdrop-blur-md"
            : "bg-transparent"
          } ${isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-0rem)]"
          } max-lg:w-full `}
      ></div>

      <div
        className={`fixed top-0 flex justify-between left-[calc(0rem)] z-2 max-lg:left-0 items-center px-8 py-2 transition-all duration-300 ${isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-0rem)]"
          } max-lg:w-full `}
      >
        <div className="flex items-center">
          
        </div>
        <div>
        <button
          onClick={handleClick}
          className="flex items-center justify-center p-2 rounded-full ml-[calc(11rem)] max-lg:ml-0 mt-5 bg-gray-200 hover:bg-gray-300 transition-colors duration-200" // Added styling
          aria-label="Go back" // Add accessibility
        >
          <SquareArrowLeft className="w-6 h-6 text-gray-700" /> {/* Adjusted icon size and color */}
        </button>
        </div>
        
        <div className="ml-auto mr-2 flex mt-4 p-2 text-white text-sm rounded-lg">
          <p className="max-lg:hidden" style={{
          textShadow: `
            -1px -1px 0 gray,
            1px -1px 0 gray,
            -1px 1px 0 gray,
            1px 1px 0 gray
          `,
        }}>Current Environment: </p>

              </div>
              <div className=" mt-4 mr-5">
                <EnvironmentSelector />
              </div>
              <div className="flex space-x-8">
                <CustomAlertDialog color={highlightColor} />
              </div>
              <NavMobile
                selectedSection={selectedSection}
                setSelectedSection={setSelectedSection}
              />
            </div>
    </header>
  );
}
