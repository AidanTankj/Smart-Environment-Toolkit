"use client"; // This makes it a Client Component

import { useState } from "react";
import {HeaderFadeDashboard} from "@/components/ui/header-fade";
const Home = dynamic(() => import("@/app/dashboard/home/home"), { ssr: false });
const Maps = dynamic(() => import("@/app/dashboard/maps"), { ssr: false });
const Staff = dynamic(() => import("@/app/dashboard/staff"), { ssr: false });

import Sidebar from "@/components/ui/sidebar1";
import React from "react";
import dynamic from "next/dynamic";

export default function DashboardClient() {
  const [selectedSection, setSelectedSection] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar
        selectedSection={selectedSection}
        setSelectedSection={setSelectedSection}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content */}
      <div className={`flex flex-col flex-1 transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-20"}`}>
        {/* Header */}
        <header>
          <div className="flex-1">
            <HeaderFadeDashboard isSidebarOpen={isSidebarOpen} />
          </div>
        </header>

        {/* Main Section Content */}
        <main className="flex-1 bg-gray-100">
          <div className="bg-[url('@/components/bg2.jpg')] bg-[size:35%] grid grid-rows-[20px_1fr_20px] justify-items-center min-h-screen p-8 pt-11">
            <div className="w-full flex flex-col gap-8 row-start-2 items-center py-7">
              {selectedSection === "home" && <Home />}
              {selectedSection === "about" && <Maps />}
              {selectedSection === "contact" && <Staff />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
