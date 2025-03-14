import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Ensure the correct Prisma import path

export async function PUT() {
  try {
    // Update all environments to be inactive
    const updatedEnvironments = await prisma.envSettings.updateMany({
      data: { isActive: false },
    });

    return NextResponse.json(
      {
        message: "Successfully updated all environments to inactive",
        updatedCount: updatedEnvironments.count, // Returns how many records were updated
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("❌ Error updating environment settings:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
