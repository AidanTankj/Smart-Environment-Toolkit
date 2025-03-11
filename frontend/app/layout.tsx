"use client"
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Sidebar from "@/components/ui/sidebar1";
import {HeaderFade} from "@/components/ui/header-fade";
import React from "react";
import type { AppProps } from "next/app";
import { usePathname } from "next/navigation";
import { HeaderFadeDashboard } from "@/components/ui/header-fade";
import { useState } from "react";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }: { children: React.ReactNode;}) {
  const pathname = usePathname(); // Get the current route
  const isRootPage = pathname === "/airport"; // Check if it's the root page
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [selectedSection, setSelectedSection] = useState("home");


  if (isRootPage) {
    return (
      <html lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}> 
          <div className="flex h-screen">               
            <header>
              <div className="flex-1">
                <HeaderFade isSidebarOpen={false} noSidebar={"w-full"}/>
              </div>
            </header>
            <main className="flex-1 bg-gray-100">
              {children}
            </main>
          </div>
       </body>
      </html>
    );
  }

  return (  
    <html lang="en">
   <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>

{/*       <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}> 
        <div className="flex h-screen">
          <Sidebar selectedSection={selectedSection} setSelectedSection={setSelectedSection} isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

          <div
            className={`flex flex-col flex-1 transition-all duration-300 ${
            isSidebarOpen ? "ml-64" : "ml-20"
          }`}>                 
            <header>
              <div className="flex-1">
                <HeaderFadeDashboard isSidebarOpen={isSidebarOpen}/>
              </div>
            </header>
            
            <main className="flex-1 bg-gray-100">

              {children}
            </main>

          </div>
        </div>
 
      </body> */}
    </html>
  );
}
