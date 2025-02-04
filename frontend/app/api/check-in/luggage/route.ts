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
    const { personPicoId, luggagePicoId, passportN } = body;

    // Validate input
    console.log("Validating personPicoId, luggagePicoId, passportN");
    if (!personPicoId || !luggagePicoId || !passportN) {
      return NextResponse.json(
        { error: "personPicoId, luggagePicoId and passportN are required" },
        { status: 400 },
      );
    }

    // Get person data from flightInfo table
    console.log("Checking if person exists in flightInfo table");
    const person = await prisma.flightInfo.findUnique({
      where: { passport: passportN },
    });

    if (!person) {
      return NextResponse.json(
        { error: "Person does not exist" },
        { status: 404 },
      );
    }

    // Convert personPicoId to an integer
    const personPicoIdInt = parseInt(personPicoId, 10);

    // Check if the person already exists in the passengers table
    // If it does, update the person's details
    console.log("Checking if person exists in passengers table");
    let personFound = await prisma.passengers.findUnique({
      where: { passport: passportN },
    });

    if (!personFound) {
      // Create a new person in the passengers table
      console.log("Creating a new person in passengers table");
      const newPerson = await prisma.passengers.create({
        data: {
          passport: passportN,
          zoneN: "0",
          picoId: personPicoIdInt,
        },
      });

      personFound = newPerson;
    }

    // Update the person's details if they already exist
    console.log("Updating person in passengers table");
    await prisma.passengers.update({
      where: { passport: passportN },
      data: {
        picoId: personPicoIdInt,
      },
    });

    // Convert luggagePicoId to an integer
    const luggagePicoIdInt = parseInt(luggagePicoId, 10);

    // Create a new luggae
    console.log("Create a new luggage");
    const luggage = await prisma.luggages.create({
      data: {
        picoId: luggagePicoIdInt,
        passengerId: passportN,
      },
    });

    // Return the token and user details
    const response = NextResponse.json(
      {
        message: "New luggage created",
        luggage: luggage,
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
