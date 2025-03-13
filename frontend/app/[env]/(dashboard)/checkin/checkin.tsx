"use client"
import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useConfig, DEFAULT_CONFIG  } from "@/lib/config";
import { useEffect, useState } from "react";
import { toast } from "sonner";


export default function checkin() {
  const { config } = useConfig();
  const [loadingTimeout, setLoadingTimeout] = useState(false);

  useEffect(() => {
    if (!config || !config.checkinTabs) {
      const timeoutId = setTimeout(() => {
        setLoadingTimeout(true);
      }, 7000);

      return () => clearTimeout(timeoutId);
    }
  }, [config]); // Dependency on config

  useEffect(() => {
    if (loadingTimeout && (!config || !config.checkinTabs)) {
      toast.warning('Default configuration loaded.');
    }
  }, [loadingTimeout, config]);

  const checkinTabs =
    config && config.checkinTabs && !loadingTimeout
      ? config.checkinTabs
      : DEFAULT_CONFIG.checkinTabs;

  if (!config || (!config.checkinTabs && !loadingTimeout)) {
    return <div className="rounded border bg-white text-black p-4 h-14">Loading...</div>;
  }

  return (
      <main className="w-full flex flex-col max-lg:gap-5 mr-10 max-lg:mr-0 gap-8 row-start-2 items-center py-7">
        <div>
          <h1 className="translate-x-[-5px] text-6xl font-bold text-white max-lg:text-3xl">
            Check-in
          </h1>
        </div>
        <div className="w-[90%] sm:w-70 max-w-md gap-6">
        <Tabs defaultValue={checkinTabs[0].value}>
            <TabsList>
              {checkinTabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {checkinTabs.map((checkinTabs) => (
              <TabsContent key={checkinTabs.value} value={checkinTabs.value} className="text-black bg-white bg-opacity-95 p-10 max-lg:p-7 rounded-lg max-lg:mt-3 ">
                <h2 className="text-2xl font-bold">{checkinTabs.label}</h2>
                <p>{checkinTabs.content}</p>
                <ProfileForm />
              </TabsContent>
            ))}
          </Tabs>

        </div>
      </main>
  );
}
