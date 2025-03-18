import { NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET() {
    const supabase: SupabaseClient = createClient(
        process.env.SUPABASE_URL as string,
        process.env.SUPABASE_KEY as string
      ); 
    try {
        // ✅ Step 1: Get active environment
        const { data: activeEnv, error: envError } = await supabase
            .from("envSettings")
            .select("id")
            .eq("isActive", true)
            .single();

        if (envError || !activeEnv) {
            console.error("Error fetching active environment:", envError?.message || "No active environment found");
            return NextResponse.json({ error: "No active environment found" }, { status: 404 });
        }

        // ✅ Step 2: Fetch emergency types where envSettingsId = activeEnv.id
        const { data: emergencies, error: emergencyError } = await supabase
            .from("EmergencySettings")
            .select("id, label")
            .eq("envSettingsId", activeEnv.id);

        if (emergencyError) {
            console.error("Error fetching emergency types:", emergencyError.message);
            return NextResponse.json({ error: emergencyError.message }, { status: 500 });
        }

        console.log("Fetched emergency types:", emergencies); // ✅ Debugging log
        return NextResponse.json(emergencies, { status: 200 });

    } catch (err) {
        console.error("Unexpected Server Error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
