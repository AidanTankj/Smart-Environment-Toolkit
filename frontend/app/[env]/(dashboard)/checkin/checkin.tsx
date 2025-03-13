"use client"
import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useConfig } from "@/lib/config";


export default function checkin() {
  const { config } = useConfig();

  if (!config || !config.checkinTabs) {
    return <div>Loading...</div>; // Handle loading state
  }

  return (
      <main className="w-full flex flex-col max-lg:gap-5 mr-10 max-lg:mr-0 gap-8 row-start-2 items-center py-7">
        <div>
          <h1 className="translate-x-[-5px] text-6xl font-bold text-white max-lg:text-3xl">
            Check-in
          </h1>
        </div>
        <div className="w-[90%] sm:w-70 max-w-md gap-6">
        <Tabs defaultValue={config.checkinTabs[0].value}>
            <TabsList>
              {config.checkinTabs.map((tab) => (
                <TabsTrigger key={tab.value} value={tab.value}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {config.checkinTabs.map((checkinTabs) => (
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
