import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "your-secret-key-very-long";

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
    console.log("Validating username and password");
    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password are required" },
        { status: 400 },
      );
    }

    // Check if the username already exists
    console.log("Checking if the username already exists");
    const existingStaff = await prisma.staffs.findUnique({
      where: { username },
    });

    if (!existingStaff) {
      return NextResponse.json(
        { error: "Username doesn't exitst. Try again!" },
        { status: 400 },
      );
    }

    // Encrypt the password using sha256
    console.log("Encrypting the password");
    const encryptedPassword = crypto
      .createHash("sha256")
      .update(password)
      .digest("hex");

    // Check if the password hash corresponds to the one given
    console.log("Getting the password hash from the database");
    const existingPassword = await prisma.staffs.findUnique({
      where: { password: encryptedPassword },
    });

    if (existingPassword != encryptedPassword) {
      return NextResponse.json(
        { error: "This is not the correct password LOL" },
        { status: 400 },
      );
    }

    // Create JWT token
    const token = jwt.sign(
      { id: existingStaff.staffId, username: existingStaff.username }, // Payload
      SECRET_KEY, // Secret key
      { expiresIn: "1h" }, // Token expiration
    );

    // Return 200 OK response if successful and the new staff data
    console.log(
      "Returning 200 OK response if successful and the new staff data",
    );

    // Return the token and user details
    const response = NextResponse.json(
      {
        message: "Login successful",
        token, // Return the JWT token
        staff: {
          id: existingStaff.staffId,
          username: existingStaff.username,
          role: existingStaff.role,
        },
      },
      { status: 200 },
    );

    // Set the JWT token as a cookie
    response.cookies.set("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "strict" : "lax", // Allow flexibility in development
      path: "/", // available on all routes
      maxAge: 60 * 60, // 1 hour
    });

    return response;
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
