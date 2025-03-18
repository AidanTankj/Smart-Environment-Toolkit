import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest): Promise<NextResponse> {
  try {
    // Create Supabase client
    const supabase: SupabaseClient = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_KEY as string
    ); 

    // Fetch active environment
    const { data, error } = await supabase
      .from("envSettings")
      .select("mapImageUrl")
      .eq("isActive", true)
      .single();

    // Log results for debugging
    console.log("🔍 Supabase Query Result:", data, error);

    // Handle case where no active environment is found
    if (!data || !data.mapImageUrl) {
      return NextResponse.json(
        { mapImageUrl: "/airport-map.png" }, // Default fallback image
        { status: 200 }
      );
    }

    return NextResponse.json({ mapImageUrl: data.mapImageUrl }, { status: 200 });

  } catch (error) {
    console.error("🚨 Error fetching active environment map image:", error);
    return NextResponse.json({ error: "Failed to fetch map image" }, { status: 500 });
  }
}
