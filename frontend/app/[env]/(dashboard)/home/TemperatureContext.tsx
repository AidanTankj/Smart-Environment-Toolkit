// TemperatureContext.tsx
"use client";

import React, { createContext, useState, useContext, useEffect } from "react";

interface TemperatureContextType {
  temperatureData: any[]; // Adjust the type as needed
  setTemperatureData: React.Dispatch<React.SetStateAction<any[]>>;
  loading: boolean;
  error: string | null;
}

const TemperatureContext = createContext<TemperatureContextType | undefined>(
  undefined,
);

export const TemperatureProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [temperatureData, setTemperatureData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTemperatureData() {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        const response = await fetch(
          `${baseUrl}/api/get-info/latest-temps-by-zone`,
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          },
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTemperatureData(data.values || []);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred",
        );
      } finally {
        setLoading(false);
      }
    }

    fetchTemperatureData();
  }, []);

  return (
    <TemperatureContext.Provider
      value={{ temperatureData, setTemperatureData, loading, error }}
    >
      {children}
    </TemperatureContext.Provider>
  );
};

export const useTemperature = () => {
  const context = useContext(TemperatureContext);
  if (!context) {
    throw new Error(
      "useTemperature must be used within a TemperatureProvider",
    );
  }
  return context;
};