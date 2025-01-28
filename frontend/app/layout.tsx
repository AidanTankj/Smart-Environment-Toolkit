"use client"
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import Sidebar from "@/components/ui/sidebar1";
import HeaderFade from "@/components/ui/header-fade";
import React from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  return (
    
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}> 
        <div className="flex h-screen">
          <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

          <div
            className={`flex flex-col flex-1 transition-all duration-300 ${
            isSidebarOpen ? "ml-64" : "ml-20"
          }`}>                 
            <header>
              <div className="flex-1">
                <HeaderFade isSidebarOpen={isSidebarOpen}/>
              </div>
              {/* Add buttons, links, or other header elements */}
            </header>

 {/*            <header className="flex-1 max-w-full px-4">
             <HeaderFade buttonText="Staff Login" buttonLink="/staffLogin"/>
            </header> */}
            
            <main className="flex-1 bg-gray-100">
             {children}
            </main>

          </div>
        </div>
 
      </body>
    </html>
  );
}
