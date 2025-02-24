import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define the API handler
export async function POST(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Confirm that the staff is logged in
    const staff = JSON.parse(req.headers.get("user") || "{}");

    if (!staff) {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 },
      );
    }

    // Get the body of the request
    const body = await req.json();
    const { personPicoId, passportN } = body;

    // Validate input
    console.log("Validating personPicoId, passportN");
    if (!personPicoId || !passportN) {
      return NextResponse.json(
        { error: "personPicoId and passportN are required" },
        { status: 400 },
      );
    }

    // Find the person in the flightInfo table through the passportN
    console.log("Checking if person exists in flightInfo table");
    const person = await prisma.flightInfo.findUnique({
      where: { passport: passportN },
    });

    if (!person) {
      console.log("Person not found in flightInfo table");
      return NextResponse.json(
        { error: "Person not found in flightInfo" },
        { status: 404 },
      );
    }

    // Check if the personPicoId exists in the visitors table
    // If it does, remove it from the visitors table
    console.log("Checking if person exists in visitors table");
    console.log("personPicoId type:", typeof personPicoId, personPicoId);
    const personPicoIdInt = parseInt(personPicoId, 10);
    console.log(
      "personPicoIdInt type:",
      typeof personPicoIdInt,
      personPicoIdInt,
    );

    if (isNaN(personPicoIdInt)) {
      return NextResponse.json(
        { error: "Invalid picoId format, must be a number" },
        { status: 400 },
      );
    }

    const visitor = await prisma.visitors.findUnique({
      where: { picoId: personPicoIdInt }, // Correctly using an integer
    });

    console.log("visitor:", visitor);

    const visitorZoneN = visitor?.zoneN;

    if (visitor) {
      console.log("Deleting person from visitors table");
      await prisma.visitors.deleteMany({
        where: { picoId: personPicoIdInt },
      });
    }

    // Check if the person already exists in the passengers table
    // If it does, update the person's details
    // If it doesn't, create a new person in the passengers table
    console.log("Checking if person exists in passengers table");
    let personFound = await prisma.passengers.findUnique({
      where: { passport: passportN },
    });

    if (!personFound) {
      // Create a new person in the passengers table
      console.log("Creating new passenger");
      personFound = await prisma.passengers.create({
        data: {
          passport: passportN,
          zoneN: visitorZoneN || "0", // Set zone 0 by default
          pico: {
            connect: { picoId: personPicoIdInt },
          },
        },
      });
    }

    // Update the person's details if they already exist
    console.log("Updating person in passengers table");
    await prisma.passengers.update({
      where: { passport: passportN },
      data: {
        picoId: personPicoIdInt,
      },
    });

    // Update picos table to show that the current picoId changes role from visitor to passenger
    await prisma.picos.updateMany({
      where: { picoId: personPicoIdInt },
      data: { role: "passenger" },
    });

    // Return the token and user details
    const response = NextResponse.json(
      {
        message: "New passenger checked in successfully",
        passenger: personFound,
      },
      { status: 200 },
    );

    console.log("Returning new luggage details");
    return response;
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
