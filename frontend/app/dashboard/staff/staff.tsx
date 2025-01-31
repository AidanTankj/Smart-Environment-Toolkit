import { revalidatePath } from "next/cache";
import { StaffData, columns } from "./columns"
import { DataTable } from "./data-table"

async function getData(): Promise<StaffData[]> {
  // Fetch data from your API here.
  return [
    {
      staffId: 22,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny"
    },
    {
      staffId: 22,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny"
    },
    {
      staffId: 22,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny"
    },
    {
      staffId: 22,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny"
    },
    // ...
  ]
}


/* export default async function Home() {
  const data = await getData();

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`api...`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete entry.");
      }

      console.log(`Deleted staff with ID: ${id}`);
      revalidatePath("/dashboard"); 
       
    } catch (error) {
      console.error("Error deleting staff:", error);
    }
  };

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns(handleDelete)} data={data} />
    </div>
  );
}
 */

export default async function DemoPage() {
  const data = await getData()
 
  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  )
}