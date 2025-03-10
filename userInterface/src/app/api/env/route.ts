import { NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Function to fetch the active environment
export async function GET(req: Request) {

    const supabase: SupabaseClient = createClient(
        process.env.SUPABASE_URL as string,
        process.env.SUPABASE_KEY as string
      ); 
    
      try {
        const { data, error } = await supabase
            .from("environment_settings")
            .select("*")
            .eq("is_active", true)
            .single();

        if (error) {
            console.error("Supabase Error:", error.message);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        // ✅ Ensure we return a response even if `data` is null
        if (!data) {
            return NextResponse.json({ error: "No active environment found" }, { status: 404 });
        }

        return NextResponse.json(data, { status: 200 });
    } catch (err) {
        console.error("Unexpected Server Error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}

