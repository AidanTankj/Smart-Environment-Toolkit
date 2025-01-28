import React from "react";

export default function Sidebar({ isOpen, toggleSidebar }: { isOpen: boolean; toggleSidebar: () => void }) {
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
          <li className="p-4">Home</li>
          <li className="p-4">About</li>
          <li className="p-4">Contact</li>
        </ul>
      </nav>
    </div>
  );
}
