import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest) {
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
    
    // Check if the device ID exists in the database
    // Fetch user from Supabase
    const { data: device, error: deviceError } = await supabase
      .from("Picos")
      .select("picoId, role") // Selecting relevant fields
      .eq("picoId", device_id)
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
      flight?: string;
      zoneN?: number;
      passport?: string;
    };

    let userDetails: UserDetails = { 
      role: device.role,
      device_id: device_id,
     };

    if (device.role === "passenger") {
      // Fetch passenger details
      const { data: passenger, error: passengerError } = await supabase
        .from("Passengers")
        .select("passport")
        .eq("picoId", device_id)
        .single();

      if (!passengerError && passenger?.passport) {
        // Fetch flight details
        const { data: flightInfo} = await supabase
          .from("FlightInfo")
          .select("name, surname, flightN, passport")
          .eq("passport", passenger.passport)
          .single();

        userDetails = {
          role: device.role,
          device_id: device_id,
          name: flightInfo?.name || "Unknown",
          surname: flightInfo?.surname || "Unknown",
          flight: flightInfo?.flightN || null, // Include flight details if available
          passport: passenger.passport,
        };
      }
    }

    return NextResponse.json({
      message: "Login successful",
      user: userDetails,
    });
  } catch (error) {
    console.error("API Error in /api/qr-login:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}