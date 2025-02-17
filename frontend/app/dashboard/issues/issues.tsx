import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Issues() {
  return (
      <main className="w-full flex flex-col gap-8 row-start-2 items-center py-7">
        <div>
          <h1 className="translate-x-[-5px] text-6xl font-bold text-white">
            Check-in
          </h1>
        </div>
    
      </main>
  );
}
