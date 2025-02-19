import Image from "next/image";
import { ProfileForm4 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  return (
    <div className="bg-[url('/bg2.jpg')] bg-[size:35%] grid grid-rows-[20px_1fr_20px] justify-items-center min-h-screen p-8 pt-11 font-[family-name:var(--font-geist-sans)]">
      
      <main className="w-full flex flex-col gap-8 row-start-2 items-center justify-center mt-10 mb-40">

        <div className="w-full sm:w-70 max-w-md gap-6">
          <div className="text-black bg-white bg-opacity-95 p-10 rounded-lg max-lg:mt-10">
            <h2 className="text-2xl font-bold">Staff Login</h2>
            <ProfileForm4 />

          </div>             
        </div>

      </main>
    </div>
  );
}
