import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Create Supabase client
    const supabase: SupabaseClient = createClient(
      process.env.SUPABASE_URL as string,
      process.env.SUPABASE_KEY as string
    ); 

    // Get the `device_id` from the query params
    const { searchParams } = new URL(req.url);
    const deviceId = searchParams.get("device_id")?.toString();

    if (!deviceId) {
      return NextResponse.json(
        { error: "device_id query parameter is required" },
        { status: 400 },
      );
    }

    console.log(`🔍 Fetching latest movement for device_id: ${deviceId}`);

    const picoId = parseInt(deviceId, 10);

    if (isNaN(picoId)) {
      return NextResponse.json(
        { error: "Invalid device_id format" },
        { status: 400 },
      );
    }

    // Fetch the latest movement record for the given device_id
    const { data: passenger, error } = await await supabase
      .from("EnvData")
      .select("zoneN")
      .eq("picoId", picoId)
      .single();


    //console.log(`✅ Latest zone for device ${deviceId}:`, passenger.zoneN);

    // Fetch luggage data linked to the passport
    // const luggage = await prisma.luggages.findMany({
    //   where: { passengerId: passenger.passport.trim() }, // Ensure exact match
    // });

    if (error || !passenger) {
      return NextResponse.json(
          { error: "Failed to fetch passenger zone" },
          { status: 500 }
      );
  }
  
  return NextResponse.json({
      message: "Latest zone retrieved successfully",
      zone: passenger.zoneN, // Now this works correctly
  }, { status: 200 });

  } catch (error: unknown) {return NextResponse.json({ error: "Internal server error" }, { status: 500 });}
}
