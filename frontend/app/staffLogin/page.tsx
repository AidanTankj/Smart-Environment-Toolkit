import Image from "next/image";
import { ProfileForm2 } from "@/components/ui/form";
import logo from "@/components/Aiport Logo2.svg";
import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-[url('@/components/bg2.jpg')] !bg-[rgba(0, 0, 0, 0.07)] backdrop-blur-sm bg-[size:35%] grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-14 sm:p-11 font-[family-name:var(--font-geist-sans)]">
      
      {/* Header */}
      <header className="fixed top-0 left-0 w-full flex items-center justify-between px-8 py-2">
        <div className="flex items-center">
          <Image src={logo} alt="Logo" width={250} height={42} />
        </div>

        <Link href="/">
          <button className="mt-2 px-4 py-2 bg-black bg-opacity-50 text-white rounded-md hover:bg-black hover:bg-opacity-65">
            User Login

          </button>
        </Link>
      </header>

      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <div>
          <h1 className="translate-x-[-5px] text-5xl font-bold text-white">
            Welcome
          </h1>
        </div>
        <div className="w-full sm:w-64 max-w-md">
          <ProfileForm2 />
        </div>

      </main>
    </div>
  );
}
