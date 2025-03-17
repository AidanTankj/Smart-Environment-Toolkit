"use client"; // This ensures it's a client component

import { StaffData, columns } from "./columns";
import { DataTable } from "./data-table";
import { useConfig } from "@/lib/config";
import { useEffect, useState } from "react";

function useStaffData(): StaffData[] {
  const { config } = useConfig();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
  const [data, setData] = useState<StaffData[]>([]);

  useEffect(() => {
    if (!config?.id) return; // Prevents fetching when config is not ready

    const fetchData = async () => {
      try {
        const response = await fetch(
          `${baseUrl}/api/get-info/staff-envData?id=${config.id}`,
        );
        const result = await response.json();
        console.log("Raw Staff Data:", result.staff);

        // Transform data to match table format
        setData(
          (result.staff || []).map((staff) => ({
            staffId: staff.id,
            username: `${staff.name} ${staff.surname}`, // Merge name and surname
          })),
        );
      } catch (error) {
        console.error("Error fetching staff data:", error);
      }
    };

    fetchData();
  }, [config.id]);

  console.log("Formatted Staff Data for Table:", data);
  return data;
}

export default function DemoPage() {
  const data = useStaffData(); // Use the hook to get the data

  return (
    <div className="container mt-10 mx-auto max-lg:mx-0">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
