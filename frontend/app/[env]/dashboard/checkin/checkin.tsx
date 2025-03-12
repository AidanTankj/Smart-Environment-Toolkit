import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function checkin() {
  return (
      <main className="w-full flex flex-col max-lg:gap-5 mr-10 max-lg:mr-0 gap-8 row-start-2 items-center py-7">
        <div>
          <h1 className="translate-x-[-5px] text-6xl font-bold text-white max-lg:text-3xl">
            Check-in
          </h1>
        </div>
        <div className="w-[90%] sm:w-70 max-w-md gap-6">
          <Tabs defaultValue="passenger">
            <TabsList>
              <TabsTrigger value="passenger">Passenger</TabsTrigger>
              <TabsTrigger value="staff">Staff</TabsTrigger>
              <TabsTrigger value="luggage">Luggage</TabsTrigger>
            </TabsList>

            <TabsContent value="passenger" className="text-black bg-white bg-opacity-95 p-10 max-lg:p-7 rounded-lg max-lg:mt-3 ">
              <h2 className="text-2xl font-bold">Passenger</h2>
              <p>Pico registration for passengers.</p>
              <ProfileForm />
            </TabsContent>

            <TabsContent value="staff" className="text-black bg-white bg-opacity-95 p-10 max-lg:p-7 rounded-lg max-lg:mt-3 ">
              <h2 className="text-2xl font-bold">Staff</h2>
              <p>Pico registration for staff members.</p>
              <ProfileForm2 />
            </TabsContent>

            <TabsContent value="luggage" className="text-black bg-white bg-opacity-95 p-10 max-lg:p-7 rounded-lg max-lg:mt-3 ">
              <h2 className="text-2xl font-bold">Luggage</h2>
              <p>Pico registration for luggage.</p>
              <ProfileForm3 />
            </TabsContent>
          </Tabs>

        </div>
      </main>
  );
}
