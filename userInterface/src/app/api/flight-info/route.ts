import { NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";



  
export async function GET(req: Request) {

  const supabase: SupabaseClient = createClient(
    process.env.SUPABASE_URL as string,
    process.env.SUPABASE_KEY as string
  ); 
  // Extract the passport number from the query
  const { searchParams } = new URL(req.url);
  const passportNumber = searchParams.get("passport_number");

  // Validate the input
  if (!passportNumber) {
    return NextResponse.json({ error: "Passport number is required" }, { status: 400 });
  }

  // Query the database to get flight details
  const { data, error } = await supabase
    .from("FlightInfo") // Your database table for flights
    // .select("flightN, flighId, company, originCity, originCode, destinationCity, destinationCode, scheduledTime, actualTime, terminalN, gateN, gateOpenTime, gateCloseTime, flightDistance, flightDuration")
    .select("*")
    .eq("passport", passportNumber)
    .single(); // Get only one flight record per user

    if (error) {
      console.error(" Error fetching data from Supabase:", error.message);
      return NextResponse.json({ error: "Error fetching data" }, { status: 500 });
    }
  
    if (!data) {
      console.log("⚠️ No data found for this passport");
      return NextResponse.json({ error: "No flight found for this passport" }, { status: 404 });
    }
  
    console.log("✅ Data retrieved from DB:", data);
    return NextResponse.json(data, { status: 200 });
  }

