import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define the API handler
export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    console.log("Fetching active environment...");

    // Step 1: Find the active environment
    const activeEnv = await prisma.envSettings.findFirst({
      where: { isActive: true },
      select: { id: true }, // Only retrieve the `id` field
    });

    if (!activeEnv) {
      return NextResponse.json(
        { error: "No active environment found." },
        { status: 404 }
      );
    }

    console.log("Active Environment ID:", activeEnv.id);

    // Step 2: Get all announcements for the active environment
    const announcements = await prisma.announcements.findMany({
      where: { envId: activeEnv.id }, // Filter by active environment ID
      orderBy: { date: "desc" }, // Order by newest first
    });

    console.log("Fetched Announcements:", announcements);

    return NextResponse.json(
      {
        message: "Announcements retrieved successfully",
        announcements,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
