import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Adjust import path if necessary

export async function GET(req: NextRequest) {
  try {
    // Get `id` from the query parameters
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "ID parameter is required" },
        { status: 400 },
      );
    }

    console.log(`🔍 Fetching environment settings for ID: ${id}`);

    // Convert the `id` to a number
    const idAsNumber = parseInt(id, 10);

    // Fetch the environment settings from Prisma
    const environment = await prisma.envSettings.findUnique({
      where: { id: idAsNumber },
      // Turn on the environment by setting `isActive` to true
      data: { isActive: true },
    });

    if (!environment) {
      return NextResponse.json(
        { error: `No environment found for ID: ${id}` },
        { status: 404 },
      );
    }

    return NextResponse.json(environment, { status: 200 });
  } catch (error) {
    console.error("❌ Error fetching environment settings:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
