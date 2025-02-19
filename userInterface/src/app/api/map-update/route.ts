import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
    process.env.SUPABASE_URL as string,
    process.env.SUPABASE_KEY as string
);

export async function GET(req: NextRequest) {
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
        
        if (device.role === "passenger") {
            // Fetch passenger details
            const { data: userLocation, error: passengerError } = await supabase
                .from("Passengers")
                .select("zoneN")
                .eq("picoId", device_id)
                .single();
            
                return userLocation || null ;
        }
        else if (device.role === "visitor") {
            // Fetch passenger details
            const { data: userLocation, error: passengerError } = await supabase
                .from("Visitors")
                .select("zoneN")
                .eq("picoId", device_id)
                .single();
                return userLocation || null ;
            }
       
    } catch (error) {
        console.error("API Error in /api/qr-login:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}