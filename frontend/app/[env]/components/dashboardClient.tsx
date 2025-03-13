"use client";

import { useState } from "react";
import {HeaderFadeDashboard} from "@/components/ui/adaptiveElements/header-fade";
import Sidebar from "@/components/ui/adaptiveElements/sidebar1";
import React from "react";
import { useConfig } from "../../../lib/config";

interface DashboardClientProps {
  pages: { [key: string]: React.ReactNode };
}

export default function DashboardClient({ pages }: DashboardClientProps) {
  const [selectedSection, setSelectedSection] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { config} = useConfig();

  if (!config) {
      return <div>Loading config...</div>;
    }


  return (
    <div className="flex min-h-screen bg-cover bg-no-repeat w-full bg-[size:35%]"
      style={{
        backgroundImage: `url(${config?.backgroundImage})`,
    }}
    >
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
