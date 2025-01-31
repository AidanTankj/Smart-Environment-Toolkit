import { revalidatePath } from "next/cache";
import { StaffData, columns } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<StaffData[]> {
  // Fetch data from your API here.
  return [
    {
      staffId: 23,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny",
    },
    {
      staffId: 22,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny",
    },
    {
      staffId: 22,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny",
    },
    {
      staffId: 22,
      id: "728ed52f",
      amount: 100,
      username: "Little Johnny",
    },

    // ...
  ];
}

export default async function DemoPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <DataTable columns={columns} data={data} />
    </div>
  );
}
