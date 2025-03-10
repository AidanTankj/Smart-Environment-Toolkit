import Image from "next/image";
import { ProfileForm4 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  return (
      <div className="bg-[url('/bg2.jpg')] bg-[size:35%] min-h-screen flex font-[family-name:var(--font-geist-sans)] justify-center items-center">
          <div className="bg-white rounded-lg shadow-md flex w-3/4 max-w-5xl transform scale-90 mt-8 max-lg:hidden">
              <div className="w-1/2 flex items-center justify-center p-8 pt-11">
                  <main className="w-full flex flex-col gap-8 items-center justify-center mt-10 mb-40">
                      <div className="w-full sm:w-70 max-w-md gap-6">
                          <div className="my-auto text-black bg-white bg-opacity-95 p-10 rounded-lg max-lg:mt-10">
                              <h2 className="text-3xl font-bold">Staff Login</h2>
                              <ProfileForm4 />
                          </div>
                      </div>
                  </main>
              </div>

              <div className="w-1/2 relative max-lg:hidden"> {/* Hide on large screens and up */}
                  <Image
                      src="/splashartpng.png"
                      alt="Image"
                      width={500}
                      height={300}
                      className="object-cover w-full h-full rounded-r-lg"
                  />
              </div>
          </div>



      <main className="w-full flex flex-col gap-8 row-start-2 items-center justify-center mt-10 mb-40 lg:hidden">

      <div className="sm:w-70 max-w-md gap-6">
          <div className="text-black bg-white bg-opacity-95 p-10 rounded-lg max-lg:mt-10">
            <h2 className="text-2xl font-bold">Staff Login</h2>
            <ProfileForm4 />

          </div>             
        </div>

      </main>











      </div>
      
  );
}