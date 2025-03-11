// ConfigContext.tsx
"use client";
import React, { createContext, useState, useEffect, useContext } from 'react';

interface EnvironmentConfig {
  backgroundImage: string;
  logo: string;
  backgroundColor: string;
  textColor: string;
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
        // Sample data for the default configuration
        const defaultData = {
          backgroundImage: "/images/default-bg.jpg",
          logo: "/logos/default-logo.png",
          backgroundColor: "#FA3BB5",
          textColor: "#333",
        };

        setConfig(defaultData);
      } catch (error) {
        console.error('Error fetching environment config:', error);
        setConfig(null);
      }
    };
    fetchData();
  }, []); // Remove selectedConfig dependency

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