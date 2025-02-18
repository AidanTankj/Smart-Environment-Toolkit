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
    const { issueDate, issueType, issueDesc, zoneN } = body;

    // Validate input
    console.log("Validating issueDate, issueType, issueDesc and zoneN");
    if (!issueDate || !issueType || !issueDesc || !zoneN) {
      return NextResponse.json(
        { error: "Please provide all the required fields" },
        { status: 400 },
      );
    }

    // Create a new issue
    console.log("Creating a new issue");
    await prisma.issues.create({
      data: {
        issueDate,
        issueType,
        issueDesc,
        zoneN,
      },
    });

    return NextResponse.json(
      {
        message: "Issue created successfully",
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
