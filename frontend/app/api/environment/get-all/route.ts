import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Adjust import path if necessary

export async function GET() {
  try {
    // Fetch all the environments
    const environments = await prisma.envSettings.findMany();

    if (!environments) {
      return NextResponse.json(
        { error: `No environments found` },
        { status: 404 },
      );
    }

    return NextResponse.json(environments, { status: 200 });
  } catch (error) {
    console.error("❌ Error fetching environment settings:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
