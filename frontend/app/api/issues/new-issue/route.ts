import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // ✅ Initialize Supabase client
    const supabase: SupabaseClient = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_KEY as string
    );

    // ✅ Fetch active environment
    const { data: envData, error: envError } = await supabase
      .from("envSettings")
      .select("id")
      .eq("isActive", true)
      .single();

    if (envError) {
      console.error("❌ Error fetching active environment:", envError);
      return NextResponse.json({ error: "Error fetching active environment" }, { status: 500 });
    }

    if (!envData) {
      return NextResponse.json({ error: "No active environment found" }, { status: 404 });
    }

    // ✅ Get and validate request body
    const body = await req.json();
    const { issueDate, issueType, issueDesc,zoneN } = body;

    console.log("📨 Request body:", body);

    if (!issueDate || !issueType || !issueDesc || !zoneN) {
      console.error("❌ Missing required fields");
      console.log("📨 Request body:", body);
      console.log("issueDate:", issueDate);
      console.log("issueType:", issueType);
      console.log("issueDesc:", issueDesc);
      console.log("issueZoneN:", zoneN);
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // ✅ Convert issueType to integer if needed
    const issueTypeInt = parseInt(issueType, 10);
    if (isNaN(issueTypeInt)) {
      return NextResponse.json({ error: "Invalid issueType (must be a number)" }, { status: 400 });
    }

    const formattedDate = new Date(issueDate).toISOString();

    // ✅ Insert issue into Supabase
    console.log("📝 Creating a new issue...");
    const { error: insertError } = await supabase.from("Issues").insert([
      {
        issueDate: formattedDate,
        issueType: issueTypeInt,
        issueDesc,
        zoneN,
        envId: envData.id,
      },
    ]);

    if (insertError) {
      console.error("❌ Error inserting issue:", insertError);
      return NextResponse.json({ error: "Failed to create issue" }, { status: 500 });
    }

    return NextResponse.json(
      { message: "✅ Issue created successfully" },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("❌ Server Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
