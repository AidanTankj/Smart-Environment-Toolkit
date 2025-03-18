"use client";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { useEffect, useState } from "react";
import PhoneView from "./phone-view/page";
import { ColorBlindModeProvider } from "../ColorBlindModeContext";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [user, setUser] = useState<any | null>(null);

  // useEffect(() => {
  //   async function fetchUser() {
  //     const storedUser = JSON.parse(localStorage.getItem("user") || "null");

  //     if (!storedUser?.device_id) {
  //       console.error("No valid user found in localStorage.");
  //       return;
  //     }

  //     try {
  //       // Fetch latest user role from Supabase
  //       const response = await fetch(`/api/qr-login?device_id=${storedUser.device_id}`);
  //       const updatedUser = await response.json();

  //       if (updatedUser && updatedUser.role) {
  //         setUser(updatedUser); // ✅ Update state
  //         localStorage.setItem("user", JSON.stringify(updatedUser)); // ✅ Update localStorage
  //       }
  //     } catch (error) {
  //       console.error("Error fetching user role:", error);
  //     }
  //   }

  //   fetchUser(); // Fetch immediately
  //   const interval = setInterval(fetchUser, 5000); // ✅ Check for role updates every 5s

  //   return () => clearInterval(interval);
  // }, []);
  
  useEffect(() => {
    // Function to check screen width
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1000);
    };

    handleResize(); // Check screen size initially
    window.addEventListener("resize", handleResize); // Listen for screen size changes

    return () => window.removeEventListener("resize", handleResize); // Cleanup event listener
  }, []);

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {isMobile ? <PhoneView /> : <main><ColorBlindModeProvider>{children}</ColorBlindModeProvider></main>}
      </body>
    </html>
  );
}
