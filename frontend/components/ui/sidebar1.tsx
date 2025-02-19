import React from "react";
import Image from "next/image";
import logo from "@/components/logo.png"

export default function Sidebar({ isOpen, toggleSidebar, selectedSection, setSelectedSection  }: { isOpen: boolean; toggleSidebar: () => void; selectedSection: string; setSelectedSection: (section: string) => void }) {
  return (
    <div
      className={`max-lg:hidden px-3 fixed h-[95%] rounded-2xl mx-2 my-4 bg-[#141414] text-white transition-all duration-300 ${
        isOpen ? "w-64" : "w-30"
      }`}
    >

      <nav className="mt-2">
      <ul className="">
          <li 
            className={`border-y-2 border-yellow-300 bg-opacity-60 mb-2`}
          >
            <div className="flex items-center justify-center py-3">
             <Image src={logo} alt="Logo" width={50} height={42} />
            </div>
          </li>

          <li 
            className={`font-bold p-4 py-6 cursor-pointer mb-1 hover:bg-gray-700 hover:rounded-xl ${selectedSection === "home" && "bg-gray-700 rounded-xl" }`}
            onClick={() => setSelectedSection("home")}
          >
            Home
          </li>
          <li 
            className={`font-bold p-4 py-6 cursor-pointer mb-1 hover:bg-gray-700 hover:rounded-xl ${selectedSection === "checkin" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("checkin")}
          >
            Check-in
          </li>
           <li 
            className={`font-bold p-4 py-6 cursor-pointer mb-1 hover:bg-gray-700 hover:rounded-xl ${selectedSection === "maps" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("maps")}
          >
            Map
          </li>
          <li 
            className={`font-bold p-4 py-6 cursor-pointer mb-1 hover:bg-gray-700 hover:rounded-xl ${selectedSection === "staff" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("staff")}
          >
            Staff
          </li>
          <li 
            className={`font-bold p-4 py-6 cursor-pointer mb-1 hover:bg-gray-700 hover:rounded-xl ${selectedSection === "issues" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("issues")}
          >
            Issues
          </li>
          <li 
            className={`font-bold p-4 py-6 cursor-pointer mb-1 hover:bg-gray-700 hover:rounded-xl ${selectedSection === "graphs" && "bg-gray-700 rounded-xl"}`}
            onClick={() => setSelectedSection("graphs")}
          >
            Graphs
          </li>
        </ul>
      </nav>
    </div>
  );
}
