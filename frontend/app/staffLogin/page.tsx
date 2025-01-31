import { ProfileForm4} from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import HeaderFade from "@/components/ui/header-fade";

export default function Home() {
  return (
    <div className="bg-[url('@/components/bg2.jpg')] bg-[size:35%] grid grid-rows-[20px_1fr_20px] justify-items-center min-h-screen p-8 pt-11 font-[family-name:var(--font-geist-sans)]">
      <HeaderFade buttonText="Check-in" buttonLink="/"/>
    
      <main className="w-full flex flex-col gap-8 row-start-2 items-center py-7">
        <div>
          <h1 className="translate-x-[-5px] text-6xl font-bold text-white">
            Staff
          </h1>
        </div>
        <div className="w-full sm:w-70 max-w-md gap-6">
            <div className="text-black bg-white bg-opacity-95 p-10 rounded-lg">
              <h2 className="text-2xl font-bold">Login</h2>
              <p>Please enter your details.</p>
              <ProfileForm4 />
            </div>

        </div>

      </main>
    </div>
  );
}
