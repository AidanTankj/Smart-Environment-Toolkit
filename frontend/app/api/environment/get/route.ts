import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Ensure correct import path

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

    console.log(`🔍 Fetching and updating environment settings for ID: ${id}`);

    // Convert `id` to a number
    const idAsNumber = parseInt(id, 10);

    // Fetch the environment first
    const env = await prisma.envSettings.findUnique({
      where: { id: idAsNumber },
    });

    if (!env) {
      return NextResponse.json(
        { error: `No environment found for ID: ${id}` },
        { status: 404 },
      );
    }

    // Update `isActive` to true
    await prisma.envSettings.update({
      where: { id: idAsNumber },
      data: { isActive: true },
    });

    // Return the updated environment settings
    const updatedEnvironment = await prisma.envSettings.findUnique({
      where: { id: idAsNumber },
      include: { emergencySettings: true },
    });


    return NextResponse.json(
      {
        updatedEnvironment,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(
      "❌ Error fetching and updating environment settings:",
      error,
    );
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
