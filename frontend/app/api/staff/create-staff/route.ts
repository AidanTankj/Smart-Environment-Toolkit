import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateSecurePassword, encryptPassword } from "@/lib/secure-password";
import crypto from "crypto";

function generateStaffId(): string {
  return crypto.randomBytes(4).toString("hex").toUpperCase(); // 8-character hex ID
}

// Define the API handler
export async function POST(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Get the request body
    const body = await req.json();
    const { username, name, surname } = body;

    // Validate input
    console.log("Validating username, name, surname");
    if (!username || !name || !surname) {
      return NextResponse.json(
        { error: "Username, name and surname are required" },
        { status: 400 },
      );
    }

    // Check if the username already exists
    console.log("Checking if the username already exists");
    const existingStaff = await prisma.staffs.findUnique({
      where: { username },
    });

    if (existingStaff) {
      return NextResponse.json(
        { error: "Username already exists. Find another one!" },
        { status: 400 },
      );
    }

    // Generate a secure password for the staff member
    console.log("Generating a secure password");
    const password = generateSecurePassword();
    // This password will be sent to the frontend to the superstaff can give it to the staff member

    // Encrypt the password using sha256
    console.log("Encrypting the password");
    const { encryptedData, iv } = encryptPassword(password);
    const encryptedPassword = encryptedData;

    // Check if the password already exists
    console.log("Checking if the password already exists");
    const existingPassword = await prisma.staffs.findUnique({
      where: { password: encryptedPassword },
    });

    if (existingPassword) {
      return NextResponse.json(
        { error: "Someone already has this password. Be careful!" },
        { status: 400 },
      );
    }

    // Save the username and encrypted password to the database
    console.log("Saving the username and encrypted password to the database");
    const newStaff = await prisma.staffs.create({
      data: {
        staffId: generateStaffId(),
        username,
        password: encryptedPassword,
        iv,
        surname,
        name,
      },
    });

    // Return 200 OK response if successful and the new staff data
    console.log(
      "Returning 200 OK response if successful and the new staff data",
    );
    return NextResponse.json(
      {
        message: "Staff created successfully",
        staff: {
          id: newStaff.staffId,
          username: newStaff.username,
          name,
          surname,
          // We want to show the created password in the frontend
          password,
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
