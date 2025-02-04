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
    const { visitorPicoId, staffId } = body;

    // Validate input
    console.log("Validating visitorPicoId, staffId");
    if (!visitorPicoId || !staffId) {
      return NextResponse.json(
        { error: "visitorPicoId and staffId are required" },
        { status: 400 },
      );
    }

    // Check that the staffId exists in the staff table
    console.log("Checking if staff exists in staff table");
    const staffFound = await prisma.staffs.findUnique({
      where: { staffId: staffId },
    });

    if (!staffFound) {
      return NextResponse.json(
        { error: "Staff does not exist" },
        { status: 404 },
      );
    }

    // Convert visitorPicoId to an integer
    const visitorPicoIdInt = parseInt(visitorPicoId, 10);

    // Check if the personPicoId exists in the visitors table
    // If it does, remove it from the visitors table
    console.log("Checking if person exists in visitors table");
    const visitor = await prisma.visitors.findUnique({
      where: { picoId: visitorPicoIdInt },
    });

    if (!visitor) {
      return NextResponse.json(
        { error: "Visitor does not exist" },
        { status: 404 },
      );
    }

    const visitorZoneN = visitor?.zoneN;

    console.log("Deleting person from visitors table");
    await prisma.visitors.delete({
      where: { picoId: visitorPicoIdInt },
    });

    // Update the staff table with the new visitorPicoId
    console.log("Updating staff table with new visitorPicoId");
    const updatedStaff = await prisma.staffs.update({
      where: { staffId: staffId },
      data: { picoId: visitorPicoIdInt, zoneN: visitorZoneN },
    });

    if (!updatedStaff) {
      return NextResponse.json(
        { error: "Staff was not updated" },
        { status: 500 },
      );
    }

    // Return the token and user details
    const response = NextResponse.json(
      {
        message: "Staff updated successfully from visitor",
        staff: updatedStaff,
      },
      { status: 200 },
    );

    console.log("Returning new updated visitor to staff details");
    return response;
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
