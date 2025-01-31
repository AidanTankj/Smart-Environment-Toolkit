import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function home() {
  return (
    <div className="bg-[url('@/components/bg2.jpg')] bg-[size:35%] grid grid-rows-[20px_1fr_20px] justify-items-center min-h-screen p-8 pt-11 font-[family-name:var(--font-geist-sans)]">
      
      <main className="w-full flex flex-col gap-8 row-start-2 items-center py-7">
        <div>
          <h1 className="translate-x-[-5px] text-6xl font-bold text-white">
            Welcome to Home overview page
          </h1>
        </div>
        <div className="w-full sm:w-70 max-w-md gap-6">
         asdasd

        </div>

      </main>
    </div>
  );
}
