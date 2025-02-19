"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { ArrowLeft, UserCircle } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectTrigger, SelectItem, SelectContent } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

import SideBar from "@/components/sideBar";
import Header from "@/components/header";

const activePage = 4;

export default function MapPage() {
    const [user, setUser] = useState<any | null>(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user") || "null");
        setUser(storedUser);
    }, []);

    return (
        <div className="bg-white flex flex-row justify-center w-full min-h-screen">
            <div className="w-[1440px] h-[816px] relative">
                {/* Sidebar */}
                <SideBar activePage={activePage}/>
                <Header />

                <div className="mt-20 absolute w-[1020px] h-[515px] top-[60px] left-[432px]">
                    <h2 className="text-[32px] font-semibold text-[#050024]">
                        Report an Issue Anonymously & Securely
                    </h2>
                    <p className="mt-8 text-[21px] text-[#05002480]">
                        We prioritise safety, security, and service excellence. If you
                        have observed any<br/> suspicious activity, safety concerns,
                        misconduct, or any other issue that requires<br/> immediate attention, please use this Hotline Report to alert us.
                    </p>
                    <h3 className="mt-5 text-[21px] font-semibold text-[#0500241]">
                        Fill out the Hotline Report Form
                    </h3>
                    <form className="mt-8">
                        <div className="space-y-2">
                            <label className="text-lg text-[#050024]">
                                Date and time of Incident
                            </label>
                            <div className="flex gap-0 items-center">
                                <Input
                                    placeholder="dd/mm/year"
                                    className="w-48 h-[60px] bg-[#f3f3f3] rounded-[14px]"
                                />

                                <Button className="w-24 h-[60px] bg-[#14004a] rounded-[14px] ">
                                    Now
                                </Button>
                            </div>
                        </div>
                        <div className="mt-1">
                            <label className="text-lg text-[#050024]">
                                Type of accident
                            </label>
                            <Select>
                                <SelectTrigger className="w-72 h-[60px] bg-[#f3f3f3] rounded-[14px] ">
                                    choose from drop list
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">Type 1</SelectItem>
                                    <SelectItem value="2">Type 2</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-lg text-[#050024]">
                                Describe the situation
                            </label>
                            <Textarea
                                placeholder="Include any details..."
                                className="w-[480px] h-[172px] bg-[#f3f3f3] rounded-[14px]"
                            />
                            <Button className="w-[260px] h-[60px] bg-[#14004a] rounded-[14px] ">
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