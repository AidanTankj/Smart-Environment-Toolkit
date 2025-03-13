"use client";
import { Announcements } from "@/components/ui/adaptiveElements/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEFAULT_CONFIG, useConfig } from "@/lib/config";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function HomeOverview() {
  const { config } = useConfig();

  console.log("Config coming from home2", config);

  const [loadingTimeout, setLoadingTimeout] = useState(false);

  useEffect(() => {
    if (!config || !config.name) {
      const timeoutId = setTimeout(() => {
        setLoadingTimeout(true);
      }, 7000);

      return () => clearTimeout(timeoutId);
    }
  }, [config]); // Dependency on config

  useEffect(() => {
    if (loadingTimeout && (!config || !config.name)) {
      toast.warning('Default configuration loaded.');
    }
  }, [loadingTimeout, config]);

  const name =
    config && config.name && !loadingTimeout
      ? config.name
      : DEFAULT_CONFIG.name;

  if (!config || (!config.name && !loadingTimeout)) {
    return <div className="rounded border bg-white text-black p-4 h-14">Loading...</div>;
  }
  

  return (
    <div className="w-4/5 grid grid-cols-2 gap-6 p-8 my-auto pt-5 max-lg:grid-cols-1 max-lg:w-[100%] max-lg:mt-4 max-lg:p-4">
      {/* Name of the environment here*/}
      <div>
        <div>Welcome to </div>
        <h1 className="text-2xl font-semibold">
          {name || "Environment Name"}
        </h1>
      </div>

      <div className="col-span-1 flex flex-col gap-6">
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle>Announcements</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Add your announcements content here */}
            <p>This is where announcements will be displayed.</p>
            <div className="flex">
             <Announcements />
            </div>
          </CardContent>
          
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Passengers</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Add passengers data here */}
            <p>Passengers data will be displayed here.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Avg Temp</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Add average temperature data here */}
            <p>Average temperature data will be displayed here.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
