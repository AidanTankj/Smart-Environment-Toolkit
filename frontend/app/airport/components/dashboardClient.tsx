"use client"; // This makes it a Client Component

import { useState } from "react";
import {HeaderFadeDashboard} from "@/components/ui/header-fade";
/* const Home = dynamic(() => import("@/app/dashboard/home/home"), { ssr: false });
const Maps = dynamic(() => import("@/app/dashboard/maps"), { ssr: false });
const Staff = dynamic(() => import("@/app/dashboard/staff"), { ssr: false }); 

 */
/* import Home from "@/app/dashboard/home/home";
import Maps from "@/app/dashboard/maps";
import Staff from "@/app/dashboard/staff"; */
import { StaffData, columns } from "@/app/airport/dashboard/staff/columns";
import { DataTable } from "@/app/airport/dashboard/staff/data-table";
import Sidebar from "@/components/ui/sidebar1";
import React from "react";
import dynamic from "next/dynamic";

interface DashboardClientProps {
  pages: { [key: string]: React.ReactNode };
}

export default function DashboardClient({ pages }: DashboardClientProps) {
  const [selectedSection, setSelectedSection] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-cover bg-no-repeat w-full bg-[url('/bg2.jpg')] bg-[size:35%]">
      {/* Sidebar */}
      <Sidebar
        selectedSection={selectedSection}
        setSelectedSection={setSelectedSection}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Content */}
      <div className={`flex flex-col flex-1 transition-all w-full duration-300 max-lg:pl-0 pl-[calc(7.2rem)]`}>
       
        {/* Header */}
          <HeaderFadeDashboard 
            isSidebarOpen={isSidebarOpen} 
            selectedSection={selectedSection}
            setSelectedSection={setSelectedSection}
          
          />

        {/* Main Section Content */}
        <main className="flex-1 w-full">
          <div className="box-border grid justify-items-center min-h-screen max-lg:px-4 p-8 pt-20">

              {pages[selectedSection] || pages["home"]} 
      
          </div>
        </main>
      </div>
    </div>
  );
}
