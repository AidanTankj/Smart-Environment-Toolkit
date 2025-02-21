import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Get the `device_id` from the query params
    const { searchParams } = new URL(req.url);
    const deviceId = searchParams.get("device_id")?.toString();

    if (!deviceId) {
      return NextResponse.json(
        { error: "device_id query parameter is required" },
        { status: 400 },
      );
    }

    console.log(`🔍 Fetching latest movement for device_id: ${deviceId}`);

    const picoId = parseInt(deviceId, 10);

    if (isNaN(picoId)) {
      return NextResponse.json(
        { error: "Invalid device_id format" },
        { status: 400 },
      );
    }

    // Fetch the latest movement record for the given device_id
    const passenger = await prisma.passengers.findFirst({
      where: { picoId: picoId },
      orderBy: { createdAt: "desc" }, // Get the most recent entry
      select: { zoneN: true, createdAt: true, passport: true }, // Fetch passport too
    });

    if (!passenger || !passenger.passport) {
      return NextResponse.json(
        { message: "No passport found for this device" },
        { status: 404 },
      );
    }

    console.log(`✅ Latest zone for device ${deviceId}:`, passenger.zoneN);

    // Fetch luggage data linked to the passport
    const luggage = await prisma.luggages.findMany({
      where: { passengerId: passenger.passport.trim() }, // Ensure exact match
    });

    return NextResponse.json(
      {
        message: "Latest zone retrieved successfully",
        zone: passenger.zoneN,
        luggage: luggage.length > 0 ? luggage : 0, // Return `0` if no luggage is found
        lastUpdated: passenger.createdAt,
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    console.error("❌ Error fetching latest movement:", errorMessage);

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
