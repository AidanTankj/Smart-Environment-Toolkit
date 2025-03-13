import React from "react";
import Image from "next/image";
import { routes } from "@/app/airport/components/routes";  
import { useConfig } from "@/lib/config";


export default function Sidebar({ isOpen, toggleSidebar, selectedSection, setSelectedSection }: { isOpen: boolean; toggleSidebar: () => void; selectedSection: string; setSelectedSection: (section: string) => void }) {
    const { config} = useConfig();

    if (!config) {
        return <div>Loading config...</div>;
    }
    
    return (
        <div
            className={`max-lg:hidden fixed h-[95%] rounded-2xl mx-2 my-4 bg-[#141414] text-white transition-all duration-300 ${isOpen ? "w-64" : "w-30"
                } shadow-lg`}
        >
            <nav className="mt-2">
                <ul className="space-y-1">
                    <li className="pb-2 border-b border-gray-700">
                        <div className="flex items-center justify-center py-3">
                          <Image
                            src={config?.logoImageUrl || logo}
                            alt="logo"
                            width={50}
                            height={42}
                            unoptimized={!!config?.logoImageUrl} // Disable optimization for external URLs
                          />
                        </div>
                    </li>

                    {routes.map((route) => ( // Map over routes
                        <li
                            key={route.page}
                            className={`font-bold p-2 py-4 cursor-pointer rounded-lg transition-all duration-200 hover:bg-gray-700 hover:scale-105 ${selectedSection === route.page ? "bg-gray-700 scale-105" : ""
                                }`}
                            onClick={() => setSelectedSection(route.page)}
                        >
                            <span className="flex">
                                <route.icon className="w-6 h-6 mr-2" /> {/* Render icon */}
                                {route.title}
                            </span>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
