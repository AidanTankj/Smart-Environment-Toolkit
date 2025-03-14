import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Define the API handler
export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  // Get `id` from the query parameters
  const { searchParams } = new URL(req.url);
  const envId = searchParams.get("id");

  if (!envId) {
    return NextResponse.json(
      { error: "ID parameter is required" },
      { status: 400 },
    );
  }

  try {
    // Get all issues from db
    console.log("Getting all issues");
    const issues = await prisma.issues.findMany({
      where: {
        envId: Number(envId),
      },
    });

    return NextResponse.json(
      {
        message: "Issues retrieved successfully",
        issues,
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
