import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const startTime = searchParams.get("startTime");
    const envId = searchParams.get("id");

    if (!startTime) {
      return NextResponse.json(
        { error: "Start time required" },
        { status: 400 },
      );
    }

    // Convert startTime to Date object
    const start = new Date(startTime);
    start.setMinutes(0, 0, 0); // Set start time to the beginning of the hour

    const end = new Date(start);
    end.setHours(start.getHours() + 1); // Set end time to one hour later
    end.setMinutes(0, 0, 0); // Ensure it's at the exact hour

    console.log("Fetching movements between:", start, "and", end);

    const movements = await prisma.movements.findMany({
      where: {
        envId: parseInt(envId),
        createdAt: {
          gte: start,
          lte: end,
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    console.log("Fetched movements:", movements);

    return NextResponse.json({ movements });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
