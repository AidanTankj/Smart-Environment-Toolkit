"use client";
import React, { createContext, useState, useEffect, useContext } from 'react';

interface EnvironmentConfig {
  backgroundImage: string;
  logo: string;
  sidebarLogo: string;
  title: string;
  highlightColor: string;
  zoneLabels: { [key: string]: string };
  deviceMarkers: string[];
  emergencies: string[];
  checkinTabs: { value: string; label: string; content: string }[];

}



interface ConfigContextType {
  config: EnvironmentConfig | null;
}
const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

interface ConfigProviderProps {
  children: React.ReactNode;
}

export const ConfigProvider: React.FC<ConfigProviderProps> = ({ children }) => {
  const [config, setConfig] = useState<EnvironmentConfig | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Sample configuration
        const defaultData = {
          backgroundImage: "/airport-map.png",
          logo: "/next.svg",
          sidebarLogo: "/globe.svg",
          title: "",
          highlightColor: "#AA00F2" ,
          zoneLabels: {
            "1": "Checkmate",
            "2": "Security man",
            "3": "Gate 69",
            "4": "Waiting Area",
            "5": "Pleasure zone",
            "6": "Gate 4(2)0",
          },
          deviceMarkers: [],
          emergencies: [],
          checkinTabs: [
            { value: "pototo", label: "pototo", content: "Pico registration for passengers." },
            { value: "tomata", label: "tomata", content: "Pico registration for staff members." },
            { value: "kumber", label: "Lugkumbergage", content: "Pico registration for luggage." },
          ],
        }

        setConfig(defaultData);
      } catch (error) {
        console.error('Error fetching environment config:', error);
        setConfig(null);
      }
    };
    fetchData();
  }, []); 

  const value: ConfigContextType = {
    config,
  };

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  );
};
export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};