import { NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function GET() {
    
    const supabase: SupabaseClient = createClient(
        process.env.SUPABASE_URL as string,
        process.env.SUPABASE_KEY as string
      ); 
    
    try {
        const { data, error } = await supabase
            .from("announcements")
            .select("id, title, content, date")
            .order("date", { ascending: false }); // Newest first

        if (error) {
            console.error("Error fetching announcements:", error.message);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json(data, { status: 200 });
    } catch (err) {
        console.error("Unexpected Server Error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
