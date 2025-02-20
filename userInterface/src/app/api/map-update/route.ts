import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET(req: NextRequest) {

    const supabase: SupabaseClient = createClient(
        process.env.SUPABASE_URL as string,
        process.env.SUPABASE_KEY as string
      ); 

    try {
        const { searchParams } = new URL(req.url);
        const device_id = searchParams.get("device_id");

        if (!device_id) {
            return NextResponse.json({ error: "Device ID is missing" }, { status: 400 });
        }

        // Fetch user from Supabase
        const { data: device, error: deviceError } = await supabase
            .from("Picos")
            .select("picoId, role")
            .eq("picoId", device_id)
            .single();

        if (deviceError || !device) {
            return NextResponse.json({ error: "Device not registered" }, { status: 401 });
        }

        let userLocation = null;

        if (device.role === "passenger") {
            const { error } = await supabase
                .from("Passengers")
                .select("zoneN")
                .eq("picoId", device_id)
                .single();
            
            if (error) {
                return NextResponse.json({ error: "Error fetching passenger zone" }, { status: 500 });
            }

            userLocation = null;
        } else if (device.role === "visitor") {
            const {  error } = await supabase
                .from("Visitors")
                .select("zoneN")
                .eq("picoId", device_id)
                .single();

            if (error) {
                return NextResponse.json({ error: "Error fetching visitor zone" }, { status: 500 });
            }

            userLocation = null;
        }

        if (!userLocation) {
            return NextResponse.json({ error: "User location not found" }, { status: 404 });
        }

        return NextResponse.json({ zoneN: 1 }, { status: 200 });

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
