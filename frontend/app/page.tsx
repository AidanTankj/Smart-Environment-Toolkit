import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import HeaderFade from "@/components/ui/header-fade";

export default function Home() {
  return (
    <div className="bg-[url('@/components/bg2.jpg')] bg-[size:35%] grid grid-rows-[20px_1fr_20px] justify-items-center min-h-screen p-8 pt-11 font-[family-name:var(--font-geist-sans)]">
      <HeaderFade buttonText="Staff Login" buttonLink="/staffLogin"/>
      <main className="w-full flex flex-col gap-8 row-start-2 items-center py-7">
        <div>
          <h1 className="translate-x-[-5px] text-6xl font-bold text-white">
            Welcome
          </h1>
        </div>
        <div className="w-full sm:w-70 max-w-md gap-6">
          <Tabs defaultValue="passenger">
            <TabsList>
              <TabsTrigger value="passenger">Passenger</TabsTrigger>
              <TabsTrigger value="staff">Staff</TabsTrigger>
              <TabsTrigger value="luggage">Luggage</TabsTrigger>
            </TabsList>

            <TabsContent value="passenger" className="text-black bg-white bg-opacity-95 p-10 rounded-lg">
              <h2 className="text-2xl font-bold">Passenger</h2>
              <p>Pico registration for passengers.</p>
              <ProfileForm />
            </TabsContent>

            <TabsContent value="staff" className="text-black bg-white bg-opacity-95 p-10 rounded-lg">
              <h2 className="text-2xl font-bold">Staff</h2>
              <p>Pico registration for staff members.</p>
              <ProfileForm2 />
            </TabsContent>

            <TabsContent value="luggage" className="text-black bg-white bg-opacity-95 p-10 rounded-lg">
              <h2 className="text-2xl font-bold">Luggage</h2>
              <p>Pico registration for luggage.</p>
              <ProfileForm3 />
            </TabsContent>
          </Tabs>

        </div>

      </main>
    </div>
  );
}
