import React from "react";

export default function Sidebar({ isOpen, toggleSidebar, selectedSection, setSelectedSection  }: { isOpen: boolean; toggleSidebar: () => void; selectedSection: string; setSelectedSection: (section: string) => void }) {
  return (
    <div
      className={`fixed h-full bg-gray-800 text-white transition-all duration-300 ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      <button
        className="p-2 m-3 mt-8 bg-gray-700 rounded-md"
        onClick={toggleSidebar}
      >
        {isOpen ? "Close" : "Open"}
      </button>
      <nav className="mt-4">
      <ul>
          <li 
            className={`p-4 cursor-pointer hover:bg-gray-700 ${selectedSection === "home" && "bg-gray-700"}`}
            onClick={() => setSelectedSection("home")}
          >
            Home
          </li>
          <li 
            className={`p-4 cursor-pointer hover:bg-gray-700 ${selectedSection === "about" && "bg-gray-700"}`}
            onClick={() => setSelectedSection("about")}
          >
            Map
          </li>
          <li 
            className={`p-4 cursor-pointer hover:bg-gray-700 ${selectedSection === "contact" && "bg-gray-700"}`}
            onClick={() => setSelectedSection("contact")}
          >
            Staff
          </li>
        </ul>
      </nav>
    </div>
  );
}
