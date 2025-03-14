import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Adjust import path if necessary

// New API to set all 'isActive' to false
export async function PUT() {
  try {
    // Update all `isActive` values to false
    const updatedEnvironments = await prisma.envSettings.updateMany({
      data: { isActive: false },
    });

    return NextResponse.json(
      {
        message: "Successfully updated all environments to inactive",
        updatedCount: updatedEnvironments.count, // Show how many were updated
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
