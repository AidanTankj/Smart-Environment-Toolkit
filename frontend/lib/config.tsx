"use client";
import React, { createContext, useState, useEffect, useContext } from "react";

interface EnvironmentConfig {
  name: string;
  backgroundImage: string;
  title: string;
  highlightColor: string;
  zoneLabels: { [key: string]: string };
  deviceMarkers: string[];
  checkinTabs: { value: string; label: string; content: string }[];
  mapImageUrl: string;
  logoImageUrl: string;
  sidebarLogoImageUrl: string;
  issueTypes: { value: string; label: string; emoji: string }[];
  entityTypes: string[];
}

interface ConfigContextType {
  config: EnvironmentConfig | null;
}
const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

interface ConfigProviderProps {
  env: string;
  children: React.ReactNode;
}

export const DEFAULT_CONFIG: EnvironmentConfig = {
  name: "Environment name",
  backgroundImage: "/images/default-bg.jpg",
  title: "Example Application Title",
  highlightColor: "#880808",
  zoneLabels: {
    "1": "Example Zone 1",
    "2": "Example Zone 2",
    "3": "Example Zone 3",
    "4": "Example Zone 4",
    "5": "Example Zone 5",
    "6": "Example Zone 6",
  },
  deviceMarkers: ["Marker A", "Marker B", "Marker C"],
  checkinTabs: [
    { value: "exampletab1", label: "Example 1", content: "Example tab 1" },
    { value: "exampletab2", label: "Example 2", content: "Example tab 2" },
    { value: "exampletab3", label: "Example 3", content: "Example tab 3" },
  ],
  mapImageUrl: "/images/default-map.jpg",
  logoImageUrl: "/logos/default-logo.png",
  sidebarLogoImageUrl: "/logos/sidebar-logo.png",
  issueTypes: [
    { value: "ExampleEmergency1", label: "ExampleFire", emoji: "🔥" },
    { value: "ExampleEmergency2", label: "ExampleSecurity", emoji: "🚔" },
    { value: "ExampleEmergency3", label: "ExampleHazard", emoji: "⚠️" },
    { value: "ExampleEmergency4", label: "ExampleWeather", emoji: "⛅️" },
    { value: "ExampleEmergency5", label: "ExamplePower", emoji: "⚡️" },
  ],
  entityTypes: ["1,entitiy,1", "2,ett,1"],
};

export const ConfigProvider: React.FC<ConfigProviderProps> = ({
  children,
  env,
}) => {
  const [config, setConfig] = useState<EnvironmentConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true); // ✅ Track loading state

  // Sample configuration
  const defaultData = {
    backgroundImage: "/airport-map.png",
    logo: "/next.svg",
    sidebarLogo: "/globe.svg",
    title: "",
    highlightColor: "#AA00F2",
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
      {
        value: "pototo",
        label: "pototo",
        content: "Pico registration for passengers.",
      },
      {
        value: "tomata",
        label: "tomata",
        content: "Pico registration for staff members.",
      },
      {
        value: "kumber",
        label: "Lugkumbergage",
        content: "Pico registration for luggage.",
      },
    ],
  };

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true); // ✅ Set loading state at the start

      try {
        // Turn off all environments before taking off others
        // This is a PUT request to the API
        const res = await fetch("/api/environment/turnoff", {
          method: "PUT",
        });

        if (!res.ok) {
          console.error("❌ Failed to turn off all environments");
          throw new Error("Environment reset failed");
        }

        // Turn on the selected environment
        const response = await fetch(`/api/environment/get?id=${env}`);

        if (!response.ok) {
          console.error("Failed to fetch environment config");
          setConfig(defaultData);
          return;
        }

        const data = await response.json();
        console.log("Environment config:", data);

        if (!data) {
          console.error("No environment config found");
          setConfig(defaultData);
          return;
        }

        setConfig(data || defaultData);
      } catch (error) {
        console.error("Error fetching environment config:", error);
        setConfig(DEFAULT_CONFIG);
      } finally {
        setIsLoading(false); // ✅ Set loading state at the end
      }
    };
    fetchData();
  }, [env]);

  const value: ConfigContextType = {
    config,
  };

  return (
    <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>
  );
};

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error("useConfig must be used within a ConfigProvider");
  }
  return context;
};
