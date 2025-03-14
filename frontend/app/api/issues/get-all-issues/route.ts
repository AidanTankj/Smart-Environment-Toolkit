import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    const supabase: SupabaseClient = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_KEY as string
    );
    console.log("Fetching active environment...");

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

    console.log("Active Environment ID:", envData.id);

    const { data: issuesData, error: issuesError } = await supabase
      .from("Issues")
      .select("*")
      .eq("envId", envData.id);

    if (issuesError) {
      console.error("Error fetching issues:", issuesError);
      return NextResponse.json({ error: "Error fetching issues" }, { status: 500 });
    }

    console.log("Fetched issues:", issuesData);

    return NextResponse.json({
      message: issuesData && issuesData.length > 0 ? "Issues retrieved successfully" : "No issues found",
      issues: issuesData || []
    }, { status: 200 });

  } catch (error) {
    console.error("Error fetching issues:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
