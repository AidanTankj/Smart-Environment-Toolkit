import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Define the API handler
export async function POST(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    const supabase: SupabaseClient = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_KEY as string
    );

    const { data: envData, error: envError } = await supabase
      .from("envSettings")
      .select("id")
      .eq("isActive", true)
      .single();

    if (envError) {
      console.error("Error fetching active environment:", envError);
      return NextResponse.json({ error: "Error fetching active environment" }, { status: 500 });
    }

    if (!envData) {
      return NextResponse.json({ error: "No active environment found" }, { status: 404 });
    }

    // Get the request body
    const body = await req.json();
    const { issueDate, issueType, issueDescription, issueZoneN } = body;

    // Get `id` from the query parameters
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "ID parameter is required" },
        { status: 400 },
      );
    }

    console.log("Request body:", body);

    // Validate input
    console.log("Validating issueDate, issueType, issueDesc and zoneN");
    if (!issueDate || !issueType || !issueDescription || !issueZoneN) {
      return NextResponse.json(
        { error: "Please provide all the required fields" },
        { status: 400 },
      );
    }

    const formattedDate = new Date(issueDate).toISOString();

    // Create a new issue
    console.log("Creating a new issue");
    // await prisma.issues.create({
    //   data: {
    //     issueDate: formattedDate,
    //     issueType,
    //     issueDesc: issueDescription,
    //     zoneN: issueZoneN,
    //     envId: parseInt(id, 10),
    //   },
    // });
    const { error: insertError } = await supabase.from("Issues").insert({
      data: {
        issueDate: formattedDate,
        issueType,
        issueDesc: issueDescription,
        zoneN: issueZoneN,
        envId: envData.id,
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
