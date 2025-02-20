import { StaffData, columns } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<StaffData[]> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}/api/get-info/all-staff-info`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
  });

  const data = await response.json();
  return data.decryptedStaffs;
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10 max-lg:mx-0">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
