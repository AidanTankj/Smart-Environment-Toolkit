"use client";

import { useEffect, useState } from "react";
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

  const [isLoading, setIsLoading] = useState(false);
  const [configLoaded, setConfigLoaded] = useState(false);

  useEffect(() => {
    if (config) {
      setConfigLoaded(true); // Config has loaded
      setIsLoading(true); // Start showing loading
      const timer = setTimeout(() => {
        setIsLoading(false); // Stop showing loading after 2 seconds
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [config]);

  if (!config) {
    return <div className="bg-black"></div>; // Still show loading if initial config load is happening
  }

  if (isLoading && configLoaded) {
    return <div className=" w-full h-full justify-center items-center flex fixed"
    style={{ backgroundImage: config.backgroundImage

    }}> 
      <img className="mx-auto "
    src={config.logoImageUrl}
    alt="Spinning Image"
    style={{
    animation: 'spin 2s linear infinite', // Apply the animation
    width: 100,
    height: 100,
     }}
     /></div>; // Show loading for 2 seconds after config is loaded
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
