"use client";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

import SideBar from "@/components/sideBar";
import Header from "@/components/header";
import { useEffect, useState } from "react";
import UploadCSV from "../../components/UploadCSV";
import { useColorBlindMode } from "../../ColorBlindModeContext";


const activePage = 4;

export default function MapPage() {

    const [issueDate, setIncidentDate] = useState("");
    const [issueType, setIssueType] = useState<number | null>(null);
    const [issueDesc, setIssueDesc] = useState("");

    interface EmergencyType {
            id: number;
            label: string;
        }
    const [emergencyTypes, setEmergencyTypes] = useState<EmergencyType[]>([]);

    const { colorBlindMode } = useColorBlindMode();

    
    
    const handleSetCurrentDate = () => {
        const now = new Date();
        const formattedDate = now.toLocaleString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
        setIncidentDate(formattedDate);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!issueDate || !issueType || !issueDesc) {
            alert("Please fill all fields");
            return;
        }

        try {
            // Convert the date to the correct format manually
            const [datePart, timePart] = issueDate.split(", ");
            const [day, month, year] = datePart.split("/");
            const formattedDate = `${year}-${month}-${day}T${timePart}`;

            const response = await fetch("/api/submit-report", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    issueDate: formattedDate,
                    issueType:  Number(issueType), // ✅ No more type error
                    issueDesc,
                    zoneN: 1,
                }),
                
                
            });

            const data = await response.json();

            if (response.ok) {
                alert("Issue submitted successfully!");
            } else {
                alert(`Error: ${data.error}`);
            }
        } catch (error) {
            alert(`Error: ${error}`);
        }
    };

    // ✅ Fetch Emergency Types Based on Active Environment
    useEffect(() => {
        const fetchEmergencyTypes = async () => {
            try {
                const response = await fetch("/api/emergency-types");
                if (!response.ok) throw new Error("Failed to fetch emergency types");
        
                const data: EmergencyType[] = await response.json(); // ✅ Explicitly define type
                console.log("Fetched emergency types:", data); // ✅ Debugging log
                setEmergencyTypes(data);
            } catch (err) {
                console.error("Error fetching emergency types:", err);
            }
        };

        fetchEmergencyTypes();
    }, []);


    return (
        <div className="bg-white flex flex-row justify-center w-full min-h-screen">
            <div className="w-[1440px] h-[816px] relative">
                {/* Sidebar */}
                <SideBar activePage={activePage} />
                <Header />

                <div className="mt-20 absolute w-[1020px] h-[515px] top-[60px] left-[432px]">

                    <h2 className="text-[32px] font-semibold text-[#050024]">
                        Report an Issue Anonymously & Securely
                    </h2>
                    <p className="mt-8 text-[21px] text-[#05002480]">
                        We prioritise safety, security, and service excellence. If you
                        have observed any<br /> suspicious activity, safety concerns,
                        misconduct, or any other issue that requires<br /> immediate attention, please use this Hotline Report to alert us.
                    </p>
                    <h3 className="mt-5 text-[21px] font-semibold text-[#0500241]">
                        Fill out the Hotline Report Form
                    </h3>
                    <form className="mt-8" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <label className="text-lg text-[#050024]">
                                Date and time of Incident
                            </label>
                            <div className="flex gap-0 items-center">
                                <Input
                                    placeholder="dd/mm/year"
                                    value={issueDate}
                                    onChange={(e) => setIncidentDate(e.target.value)}
                                    className="w-58 h-[60px] bg-[#f3f3f3] rounded-l-[14px]"
                                />

                                <button
                                    className={`${colorBlindMode ? "w-24 h-[60px] bg-[#031618] mr-[-50px] rounded-r-[14px] text-white" : "w-24 h-[60px] bg-[#14004a] mr-[-50px] rounded-r-[14px] text-white"}`}
                                    onClick={handleSetCurrentDate}
                                    type="button"
                                >
                                    Now
                                </button>
                            </div>
                        </div>
                        <div className="mt-1">
                            <label className="text-lg text-[#050024]">Type of accident</label>
                            <Select onValueChange={(value) => setIssueType(parseInt(value, 10))}>  

                                <SelectTrigger className="w-72 h-[60px] bg-[#f3f3f3] rounded-[14px]">
                                    <SelectValue placeholder="choose from drop list" />
                                </SelectTrigger>
                                <SelectContent>
                                    {emergencyTypes.map(({ id, label }) => (
                                        <SelectItem key={id} value={id.toString()}> 
                                        {label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-lg text-[#050024]">
                                Describe the situation
                            </label>
                            <Textarea
                                placeholder="Include any details..."
                                value={issueDesc}
                                onChange={(e) => setIssueDesc(e.target.value)}
                                className="w-[480px] h-[172px] bg-[#f3f3f3] rounded-[14px]"
                            />
                            <Button
                                type="submit"
                                className={`${colorBlindMode ? "w-[260px] h-[60px] bg-[#031618] rounded-[14px] " : "w-[260px] h-[60px] bg-[#14004a] rounded-[14px] "}`}
                            >
                                Submit
                            </Button>
                            <p className="mt-4 text-[21px] text-[#05002480]">
                                Your reports help maintain a secure and efficient airport
                                environment.
                            </p>
                        </div>
                    </form >
                </div >
            </div >
        </div >
    );
}