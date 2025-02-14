import React from "react";
import Image from "next/image";
import logo from "@/components/logo.png"

export default function Sidebar({ isOpen, toggleSidebar, selectedSection, setSelectedSection  }: { isOpen: boolean; toggleSidebar: () => void; selectedSection: string; setSelectedSection: (section: string) => void }) {
  return (
    <div
      className={`max-lg:hidden fixed h-full bg-gray-800 text-white transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >

      <nav className="mt-4">
      <ul>
          <li 
            className={`p-4`}
          >
            <div>
             <Image src={logo} alt="Logo" width={250} height={42} />
            </div>
          </li>

          <li 
            className={`font-bold p-4 py-6 cursor-pointer hover:bg-gray-700 hover:rounded-xl ${selectedSection === "home" && "bg-gray-700 rounded-xl" }`}
            onClick={() => setSelectedSection("home")}
          >
            Home
          </li>
          <li 
            className={`font-bold p-1 py-6 cursor-pointer hover:bg-gray-700 hover:rounded-xl ${selectedSection === "checkin" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("checkin")}
          >
            Check-in
          </li>
           <li 
            className={`font-bold p-4 py-6 cursor-pointer hover:bg-gray-700 hover:rounded-xl ${selectedSection === "maps" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("maps")}
          >
            Map
          </li>
          <li 
            className={`font-bold p-4 py-6 cursor-pointer hover:bg-gray-700 hover:rounded-xl ${selectedSection === "staff" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("staff")}
          >
            Staff
          </li>
        </ul>
      </nav>
    </div>
  );
}
