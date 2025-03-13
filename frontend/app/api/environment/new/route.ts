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
    const {
      name,
      zoneNames,
      mapImageUrl,
      logoImageUrl,
      backgroundImage,
      labelPico,
      entityTypes,
      emergencyTypes,
      qrCodeUrl,
      isVoiceRecognitionActive,
      isActive,
    } = body;

    // Validate input
    console.log("Validating input");
    if (
      !name ||
      !zoneNames ||
      !mapImageUrl ||
      !logoImageUrl ||
      !backgroundImage ||
      labelPico == undefined ||
      !entityTypes ||
      !emergencyTypes ||
      !qrCodeUrl ||
      isVoiceRecognitionActive == undefined ||
      isActive == undefined
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    // Create emergencyTypes objects based on array
    console.log("Creating emergencyTypes objects");
    console.log(emergencyTypes);

    // Create a new movement entry
    console.log("Creating new movement entry");
    const newEnv = await prisma.envSettings.create({
      data: {
        name,
        zoneNames,
        mapImageUrl,
        logoImageUrl,
        backgroundImage,
        labelPico: true,
        entityTypes,
        qrCodeUrl,
        isVoiceRecognitionActive,
        isActive,
      },
    });

    console.log("New environment setting created successfully: ", newEnv);

    // Insert EmergencySettings related to this envSettings
    if (Array.isArray(emergencyTypes) && emergencyTypes.length > 0) {
      console.log("Creating emergency settings...");

      const emergencySettingsData = emergencyTypes.map((emergency) => ({
        label: emergency.label || "Emergency",
        message: emergency.message || "Emergency",
        colour: emergency.colour || "Red", // Default red color
        lightOn: emergency.lightOn ?? false,
        soundOn: emergency.soundOn ?? false,
        receiver: emergency.receiver || "All", // Default to all receivers
        envSettingsId: newEnv.id, // Associate with the envSettings entry
      }));

      // Bulk insert emergency settings
      for (const emergencySetting of emergencySettingsData) {
        await prisma.emergencySettings.create({
          data: emergencySetting,
        });
      }

      console.log("✅ Emergency settings created");
    }

    return NextResponse.json(
      {
        message: "New environment setting created successfully",
      },
      { status: 201 },
    );
  } catch (error: any) {
    // Safely handle the error by checking its type
    console.error("❌ Internal Server Error:", error);

    return NextResponse.json(
      { error: error.message || "An unknown error occurred" },
      { status: 500 },
    );
  }
}
