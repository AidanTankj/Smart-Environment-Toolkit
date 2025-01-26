import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define the API handler
export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Confirm that the user is logged in
    const user = JSON.parse(req.headers.get("user") || "{}");

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 },
      );
    }

    // Get the passengeers details
    console.log("Getting all passengers details");
    const allPassengersLocations = await prisma.passengers.findMany({
      where: { picoId: { not: null } },
      select: {
        passengerId: true,
        picoId: true,
        xLocation: true,
        yLocation: true,
      },
    });

    // Return the token and user details
    const response = NextResponse.json(
      {
        message: "All passengers locations",
        allPassengersLocations,
      },
      { status: 200 },
    );

    console.log("Returning all passengers locations");
    return response;
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
