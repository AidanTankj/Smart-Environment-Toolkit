import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define the API handler
export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Confirm that the staff is logged in
    const user = JSON.parse(req.headers.get("user") || "{}");

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 },
      );
    }

    // Fetch the latest temperature, humidity, and pressure values for each zone
    console.log("Getting latest temperature details");
    const values = await prisma.$queryRawUnsafe(`
    SELECT DISTINCT ON (zoneN) zoneN, temp, humidity, pressure, createdAt
    FROM "Temperatures"
    ORDER BY zoneN ASC, createdAt DESC
  `);

    // Return the latest values
    const response = NextResponse.json(
      {
        message: "Latest temperature details",
        values,
      },
      { status: 200 },
    );

    console.log("Returning latest temperature details");
    return response;
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
