import Image from "next/image";
import { ProfileForm, ProfileForm2, ProfileForm3 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Issues() {
  return (
    <main className="overflow-hidden w-full">
      <div className="w-full h-screen overflow-auto">
        {/* Container with fixed size matching the image dimensions */}
        <div style={{ width: "1200px", height: "800px" }}>
          <Image
            src="/airport-map.png"
            alt="Landscape Image"
            width={1200} // Original width of the image
            height={800} // Original height of the image
            className="object-cover" // Ensures the image fills the container
            unoptimized // Disable Next.js image optimization to prevent resizing
          />
        </div>
      </div>
    </main>
  );
}
