"use client";
import { Announcements } from "@/components/ui/adaptiveElements/dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEFAULT_CONFIG, useConfig } from "@/lib/config";
import { Circle } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

interface Announcement {
  id: number;
  title: string;
  content: string;
  date: string; // Ensure this is formatted correctly
}

export default function HomeOverview() {
  const { config } = useConfig();
 const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  console.log("Config coming from home2", config);
  const [loading, setLoading] = useState(true);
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
  

  const fetchAnnouncements = async () => {
    try {

      const baseUrl =
          process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

      const res = await fetch(`${baseUrl}/api/announcements/get-all`,{
        method: "GET",

      });
      console.log(res);
      if (!res.ok) {
        throw new Error("Failed to fetch announcements");
      }
      const data = await res.json();
      // Order data.announcements by issueDate in descending order
      //data.issues.sort((a, b) => new Date(b.issueDate) - new Date(a.issueDate));

      setAnnouncements(data.announcements);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const interval = setInterval(fetchAnnouncements, 3000);
    return () => clearInterval(interval);
  }, []);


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
          {loading === true ? ( // Check if announcements is undefined (not yet loaded)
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
