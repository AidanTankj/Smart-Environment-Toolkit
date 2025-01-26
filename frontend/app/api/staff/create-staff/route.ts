import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

// Define the API handler
export async function POST(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Get the request body
    const body = await req.json();
    const { username, password } = body;

    // Validate input
    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 },
      );
    }

    // Encrypt the password using sha256
    const encryptedPassword = crypto
      .createHash("sha256")
      .update(password)
      .digest("hex");

    // Save the username and encrypted password to the database
    const newStaff = await prisma.staffs.create({
      data: {
        username,
        password: encryptedPassword,
      },
    });

    console.log("New staff created:", newStaff);

    // Return 200 OK response if successful and the new staff data
    return NextResponse.json(
      {
        message: "Staff created successfully",
        staff: {
          id: newStaff.id,
          username: newStaff.username,
        },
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
