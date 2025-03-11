
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define the API handler
export async function POST(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Get the request body
    const body = await req.json();
    const { name, zoneNames, mapImageUrl, labelPico, entityTypes, emergencyTypes, qrCodeUrl, isVoiceRecognitionActive, isActive } = body;

    // Validate input
    console.log("Validating input");
    if (!name || !zoneNames || !mapImageUrl || !labelPico || !entityTypes || !emergencyTypes || !qrCodeUrl || !isVoiceRecognitionActive || !isActive) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Create a new movement entry
    console.log("Creating new movement entry");
    await prisma.envSettings.create({
      data: {
        name,
        zoneNames,
        mapImageUrl,
        labelPico,
        entityTypes,
        emergencyTypes,
        qrCodeUrl,
        isVoiceRecognitionActive,
        isActive,
      },
    });

    return NextResponse.json(
      {
        message: "New movement created successfully",
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
