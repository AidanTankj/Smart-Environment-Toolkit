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
    const visitor = await prisma.visitors.findUnique({
      where: { picoId: personPicoId },
    });

    const visitorZoneN = visitor?.zoneN;

    if (visitor) {
      console.log("Deleting person from visitors table");
      await prisma.visitors.delete({
        where: { picoId: personPicoId },
      });
    }

    // Add the person to the passengers table
    console.log("Creating new passenger");
    const newPassenger = await prisma.passengers.create({
      data: {
        picoId: personPicoId,
        passport: passportN,
        name: person.name,
        surname: person.surname,
        zoneN: visitorZoneN || 0, // Set zone 0 by default
      },
    });

    // Return the token and user details
    const response = NextResponse.json(
      {
        message: "New passenger checked in successfully",
        passenger: newPassenger,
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
