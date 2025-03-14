"use client";
import React, { useState, useEffect } from 'react';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "./select"; // Adjust import path if needed
import Link from 'next/link';

interface EnvironmentOption {
    id: number;
    name: string;
    directory: string;
  }
  

export const EnvironmentSelector: React.FC = () => {
  const [environments, setEnvironments] = useState<EnvironmentOption[]>([]);
  const [selectedValue, setSelectedValue] = useState<string | undefined>(undefined);


  

    const fetchEnvironments = async () => {
        try {
          const response = await fetch(`/api/environment/get-all`, {
            method: "GET",
          });
    
          if (response.ok) {
            const data = await response.json();
            console.log("all envss", data);
            setEnvironments(data);
          } else {
            console.error("Failed to fetch environments");
          }
        } catch (error) {
          console.error("Error fetching environments:", error);
        }
      };

  
  useEffect(() => {
    fetchEnvironments();
  }, []);

  const handleSelectChange = (value: string) => {
      setSelectedValue(value);
      console.log('Selected environment:', value);
  };

  return (
    <div>
      <Select onValueChange={handleSelectChange}>
        <SelectTrigger className="bg-white">
          <SelectValue placeholder="Newcastle Airport" />
        </SelectTrigger>
        <SelectContent>
        {environments.map((env, index) => (
            <Link href={`/${env.id}`} key={env.id}>
              <div
                key={env.id}
                className="group py-1 relative bg-white border rounded hover:bg-yellow-400 cursor-pointer transition-all duration-300 hover:border-gray-700 hover:shadow-md flex items-center justify-center overflow-hidden hover:translate-y-[-3px]" // Added hover effect
              >
                <span
                  className="text-md text-black transition-colors duration-200 group-hover:text-gray-100"
                  style={{ userSelect: "none" }}
                >
                  {env.name}
                </span>
            </div>
            </Link>
        ))}
        </SelectContent>
      </Select>
    </div>
  );
};