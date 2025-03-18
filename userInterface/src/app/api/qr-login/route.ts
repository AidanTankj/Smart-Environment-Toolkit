import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest): Promise<NextResponse> {
  const supabase: SupabaseClient = createClient(
    process.env.SUPABASE_URL as string,
    process.env.SUPABASE_KEY as string
  );

  const { searchParams } = new URL(req.url);
  const device_id = searchParams.get("device_id");

  if (!device_id) {
    return NextResponse.json({ error: "Device ID is missing" }, { status: 400 });
  }

  try {
    // ✅ Fetch the active environment
    const { data: activeEnv, error: envError } = await supabase
      .from("envSettings")
      .select("id")
      .eq("isActive", true)
      .single();

    if (envError || !activeEnv) {
      console.error("Error fetching active environment:", envError?.message || "No active environment found");
      return NextResponse.json({ error: "No active environment found" }, { status: 404 });
    }

    // Fetch user from Supabase
    const { data: device, error: deviceError } = await supabase
      .from("EnvData")
      .select("picoId, role, name, surname") // Selecting relevant fields
      .eq("picoId", device_id)
      .eq("envId", activeEnv.id)
      .single();

    console.log("Database response:", device, deviceError);

    if (deviceError || !device) {
      return NextResponse.json({ error: "Device not registered" }, { status: 401 });
    }

    type UserDetails = {
      role: string;
      device_id: string;
      name?: string;
      surname?: string;
    };

    const userDetails: UserDetails = {
      role: device.role,
      device_id: device.picoId,
      name: device.name || "Unknown",
      surname: device.surname || "Unknown",
    };

    return NextResponse.json({
      message: "Login successful",
      user: userDetails,
    });

  } catch (error) {
    console.error("API Error in /api/qr-login:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
