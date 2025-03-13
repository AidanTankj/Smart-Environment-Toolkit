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
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useConfig } from "@/lib/config";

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

  if (!config) {
    return <div>Loading config...</div>;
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
                <span className="text-yellow-400 font-bold">Newcastle</span>{" "}
                Airport<sup>®</sup>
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
          <Image
            src={config?.logo || logo}
            alt="Logo"
            width={250}
            height={42}
          />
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
  selectedSection,
  setSelectedSection,
}: {
  isSidebarOpen: boolean;
  selectedSection: string;
  setSelectedSection: (section: string) => void;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const { config } = useConfig();

  if (!config) {
    return <div>Loading config...</div>;
  }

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
    <header className="w-full fixed top-0 z-50 transition-all duration-300 ">
      <div
        className={`fixed transition-all left-[calc(7.2rem)] max-lg:left-0 duration-300 h-24 ${isScrolled
            ? "bg-black bg-opacity-60 backdrop-blur-md"
            : "bg-transparent"
          } ${isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-7.2rem)]"
          } max-lg:w-full `}
      ></div>

      <div
        className={`fixed top-0 flex justify-between left-[calc(7.2rem)] max-lg:left-0 items-center px-8 py-2 transition-all duration-300 ${isSidebarOpen ? "w-[calc(100%-16rem)]" : "w-[calc(100%-7.2rem)]"
          } max-lg:w-full `}
      >
        <div className="flex items-center">
          <Image
            src={config?.logoImageUrl || logo}
            alt="logo"
            width={60}
            height={60}
            unoptimized={!!config?.logoImageUrl} // Disable optimization for external URLs
          />
        </div>
        <div className="flex space-x-8">
          <CustomAlertDialog color={config.highlightColor} />
        </div>
        <NavMobile
          selectedSection={selectedSection}
          setSelectedSection={setSelectedSection}
        />
      </div>
    </header>
  );
}
