"use client";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import React from "react";
import { useEffect, useState } from "react";

interface User {
  role: string;
  device_id?: string;
  name?: string;
  surname?: string;
  flight?: string;
  zoneN?: number;
  passport?: string;
};

const Header= () => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user") || "null");
        setUser(storedUser);
    }, []);

    return (
        <header className="absolute w-[996px] h-[68px] top-[25px] left-[432px] flex justify-between items-center">
                  <h1 className="text-[38px]">
                    <span className="text-[#fdbb30] font-bold">Newcastle </span>
                    <span className="text-[#fdbb30] font-medium">Airport</span>
                  </h1>
        
                  <div className="flex items-center gap-4">
                    <span className="text-[#050024] text-[26px] font-medium">
                        {user?.role === "visitor" ? "Visitor" : `${user?.name} ${user?.passport}`}
                    </span>
                    <Avatar className="w-[68px] h-[68px]">
                      <AvatarImage
                        src={
                          user?.role === "visitor"
                            ? "https://ui-avatars.com/api/?name=User&background=random"
                            // Use a generic visitor avatar
                            : "https://c.animaapp.com/fECwvm6S/img/rectangle-12@2x.png"
                        }
                        alt={user?.role === "visitor" ? "Visitor Avatar" : `${user?.name} ${user?.surname}`}
                      />
                    </Avatar>
                  </div>
                </header>
    )
};

export default Header;