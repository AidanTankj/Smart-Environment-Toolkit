import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define the API handler
export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Extract `id` from query parameters
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "ID parameter is required" },
        { status: 400 },
      );
    }

    console.log(`🔍 Fetching environment for ID: ${id}`);

    // Convert `id` to a number
    const envIdAsNumber = parseInt(id, 10);

    // Find the environment by `id`
    const envData = await prisma.envData.findMany({
      where: { envId: envIdAsNumber, role: "staff" },
      select: { id: true, name: true, surname: true },
    });

    console.log("staff found", envData);

    if (!envData) {
      return NextResponse.json(
        { error: `No environment found for ID: ${id}` },
        { status: 404 },
      );
    }

    console.log(`✅ Found environment with envId: ${envData.id}`);

    return NextResponse.json(
      {
        message: "All staff members for the environment",
        staff: envData,
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    console.error("❌ Error fetching staff data:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
