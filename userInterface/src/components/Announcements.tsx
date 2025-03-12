"use client";
import React, { useEffect, useState } from "react";
import { useColorBlindMode } from "../ColorBlindModeContext";

interface Announcement {
    id: number;
    title: string;
    content: string;
    date: string; // Ensure this is formatted correctly
}

const Announcements = () => {
    const [announcements, setAnnouncements] = useState<Announcement[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const { colorBlindMode } = useColorBlindMode();

    useEffect(() => {
        const fetchAnnouncements = async () => {
            try {
                const response = await fetch("/api/announcements");
                const data = await response.json();
                console.log("Fetched announcements:", data); // ✅ Debug log
                setAnnouncements(data);
            } catch (err) {
                setError("Failed to fetch announcements");
                console.error("Error fetching announcements:", err);
            } finally {
                setLoading(false);
            }
        };
    
        fetchAnnouncements();
    }, []);

    if (loading) return <p>Loading announcements...</p>;
    if (error) return <p className="text-red-500">Error: {error}</p>;

    return (
        <div className="absolute top-[100px] left-[404px] ">
            <h2 className="pt-7 px-7 text-2xl font-semibold mb-4">Announcements:</h2>
            <div className={`${colorBlindMode ? "space-y-4 p-7 w-[1020px] h-[612px] rounded-[28px] bg-[#F7F7F7]" : "space-y-4 p-7 w-[1020px] h-[612px] rounded-[28px] [background:linear-gradient(180deg,rgba(197,202,233,0.4)_31.47%,rgba(253,187,48,0.4)_87.49%)] " }`}> 

                {announcements.map(({ id, title, content, date }) => (
                    <div key={id} className="flex justify-between items-center border-b pb-2">
                        <div className="flex items-center gap-3">

                            <div className="w-[48px] h-[48px] flex items-center text-[21px] justify-center rounded-full bg-gray-800 text-white font-semibold">
                                {title.charAt(0).toUpperCase()}
                            </div>

                            <div>
                                <p className="font-semibold text-[21px]">{title}</p>
                                <p className={`${colorBlindMode ? "text-black text-[19px]" : "[font-normal text-[#05002480] text-[19px]" }`}>{content}</p>
                            </div>
                        </div>
                        <span className={`${colorBlindMode ? "text-black text-[21px] text-right whitespace-nowrap" : "[font-normal text-[#05002480] text-[21px] text-right whitespace-nowrap"}`}> {new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Announcements;
