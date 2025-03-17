"use client";
import { Announcements } from "@/components/ui/adaptiveElements/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEFAULT_CONFIG, useConfig } from "@/lib/config";
import { Circle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import "@/components/ui/css/fontshadow.css";
import "@/components/ui/css/gambetta.css";
import { useTemperature } from "./TemperatureContext";
import UploadCSV from "@/app/environments/UploadCSV";

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string; // Ensure this is formatted correctly
}

export default function HomeOverview() {
  const { config } = useConfig();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [passengersData, setPassengersData] = useState<PassengersData | null>(
    null,
  );
  const [passengersLoading, setPassengersLoading] = useState<boolean>(true);
  const [passengersError, setPassengersError] = useState<string | null>(null);
  console.log("Config coming from home2", config);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingTimeout, setLoadingTimeout] = useState<boolean>(false);
  const { temperatureData, error } = useTemperature();

  useEffect(() => {
    if (!config || !config.name) {
      const timeoutId = setTimeout(() => {
        setLoadingTimeout(true);
      }, 7000);

      return () => clearTimeout(timeoutId);
    }
  }, [config]);

  useEffect(() => {
    if (loadingTimeout && (!config || !config.name)) {
      toast.warning("Default configuration loaded.");
    }
  }, [loadingTimeout, config]);

  const name =
    config && config.name && !loadingTimeout
      ? config.name
      : DEFAULT_CONFIG.name;

  if (!config || (!config.name && !loadingTimeout)) {
    return (
      <div className="rounded border bg-white text-black p-4 h-14">
        Loading...
      </div>
    );
  }

  const fetchAnnouncements = async () => {
    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

      const res = await fetch(`${baseUrl}/api/announcements/get-all`, {
        method: "GET",
      });
      console.log(res);
      if (!res.ok) {
        throw new Error("Failed to fetch announcements");
      }
      const data = await res.json();

      setAnnouncements(data.announcements);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPassengersData = async () => {
    setPassengersLoading(true);
    setPassengersError(null);
    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
      const res = await fetch(`${baseUrl}/api/env-data?id=${env}`, {
        method: "GET",
      });
      if (!res.ok) {
        throw new Error("Failed to fetch passengers data");
      }
      const data: PassengersData = await res.json();
      setPassengersData(data);
    } catch (error: any) {
      setPassengersError(error.message);
    } finally {
      setPassengersLoading(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(fetchAnnouncements, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (config?.id) {
      fetchPassengersData();
    }
  }, [config?.id]);

  return (
    <div className="w-4/5 grid grid-cols-2 gap-6 p-8 my-auto pt-5 max-lg:grid-cols-1 max-lg:w-[100%] max-lg:mt-4 max-lg:p-4">
      <div className="mr-9">
        <div className="flex flex-col">

        
        <div
          className="mt-40 max-lg:mt-1 text-xl " // Tailwind classes for size and weight
          style={{
            color: "#fff",
            fontFamily: "'Work Sans', sans-serif",
            fontWeight: 900,
            textShadow:
              "0 0 2px black, 0 0 2px black, 0 0 2px black, 0 0 2px black", // Black shadow/outline
            WebkitTextStroke: "1px black", //
          }}
        >
          Welcome to{" "}
        </div>
        <h1
          className="mt-1 max-lg:mt-1 text-6xl font-semibold left-align" // Tailwind classes for size and weight
          style={{
            color: "#fff",
            fontFamily: "'Work Sans', sans-serif",
            fontWeight: 900,
            textShadow:
              "0 0 2px black, 0 0 2px black, 0 0 2px black, 0 0 2px black", // Black shadow/outline
            WebkitTextStroke: "1px black", //
          }}
        >
          {name || "Environment Name"}
        </h1>
        </div>
      </div>

      <div className="col-span-1 flex flex-col gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            {loading === true ? (
              <div>Loading...</div>
            ) : announcements?.length > 0 ? (
              announcements?.slice(0, 3).map((announcement) => (
                <div key={announcement.id} className="flex">
                  <Circle className="w-2 mr-2" /> {announcement.title}
                </div>
              ))
            ) : (
              <div>No announcements found.</div>
            )}

            <div className="flex">
              <Announcements />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Entities</CardTitle>
          </CardHeader>
          <CardContent>
            {config.entityTypes && config.entityTypes.length > 0 ? (
              config.entityTypes
                .filter(
                  (role) => typeof role === "string" && role.trim() !== "",
                )
                .map((role, index) => (
                  <div className="flex" key={index}>
                    <Circle className="w-2 mr-2" />
                    {role}
                  </div>
                ))
            ) : (
              <div>No roles available</div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Avg Temp</CardTitle>
          </CardHeader>
          <CardContent>
            {temperatureData.length > 0 ? (
              <div>
                Average Temperature:{" "}
                {(
                  temperatureData.reduce((sum, item) => sum + item.temp, 0) /
                  temperatureData.length
                ).toFixed(2)}
                °C
              </div>
            ) : (
              <div>No temperature data available.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
