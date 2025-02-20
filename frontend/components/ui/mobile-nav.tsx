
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
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";



const logout = () => {
    // Replace logic
    console.log('User logged out');
    router.push('/');
  
  };
  



export default function NavMobile ({
    const [isOpen, setOpen] = useState(false);
    const ref = useRef(null);
    const router = useRouter(); // Use useRouter
  
    useClickAway(ref, () => setOpen(false));
  

  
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
                className="fixed top-4 right-9 p-2 text-white text-[10vw] z-50 hover:text-gray-600"
              >
                &times;
              </button>
  
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed left-[5%] right-0 top-[18%] p-5 z-50"
              >
                <p className="relative text-[7vw] text-white left-[-1%] mb-10">
                  <span className="text-yellow-400 font-bold">Newcastle</span> Airport<sup>®</sup>
                </p>
  
                <ul className="grid gap-2.5">
                  {routes.map((route, idx) => (
                    <motion.li
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: 'spring',
                        stiffness: 260,
                        damping: 20,
                        delay: 0.1 + idx / 10,
                      }}
                      key={route.title}
                      className="w-full"
                    >
                      <a
                        onClick={() => {
                          setSelectedSection("home");
                          setOpen((prev) => !prev);
                        }}
                        className="flex items-center justify-between w-full"
                        href={"#"}
                      >
                        <span className="flex items-center gap-2 text-[5.5vw] text-white">
  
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
                    type: 'spring',
                    stiffness: 260,
                    damping: 20,
                    delay: 0.1 + routes.length / 10, // Adjust delay
                  }}
                  className="flex items-center justify-between w-full mt-4" 
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  <span className="flex text-red-500 items-center gap-2 text-[5.5vw] underline">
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
}