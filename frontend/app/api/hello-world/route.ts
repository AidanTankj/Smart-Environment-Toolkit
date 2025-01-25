// api/hello-world.ts

import { NextRequest, NextResponse } from "next/server";

// Define the API handler
export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  // Define the response data
  const responseData = {
    message: "Hello, World!",
  };

  try {
    console.log("Log in the backend", responseData);
    // Send to the frontend through the response
    return NextResponse.json(responseData);
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
