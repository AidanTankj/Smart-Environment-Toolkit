import { NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Function to fetch the active environment
export async function getActiveEnvironment() {

    const supabase: SupabaseClient = createClient(
        process.env.SUPABASE_URL as string,
        process.env.SUPABASE_KEY as string
      ); 
      
    const { data, error } = await supabase
        .from("environment_settings")
        .select("*")
        .eq("is_active", true)
        .single(); // Fetch only one active environment

    if (error) {
        console.error("Error fetching active environment:", error.message);
        throw new Error(error.message);
    }

    return data;
}
