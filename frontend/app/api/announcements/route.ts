import { NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export async function POST(req: Request) {
    try {

        const supabase: SupabaseClient = createClient(
            process.env.SUPABASE_URL as string,
            process.env.SUPABASE_KEY as string
        );
        
        const { title, content } = await req.json();

        if (!title || !content) {
            return NextResponse.json({ error: "Title and content are required." }, { status: 400 });
        }

        // ✅ Get the active environment
        const { data: activeEnv, error: envError } = await supabase
            .from("envSettings")
            .select("id")
            .eq("isActive", true)
            .single();

        if (envError || !activeEnv) {
            console.error("Error fetching active environment:", envError?.message || "No active environment found");
            return NextResponse.json({ error: "No active environment found" }, { status: 404 });
        }

        // ✅ Insert new announcement
        const { error: insertError } = await supabase
            .from("announcements")
            .insert([{ title, content, date: new Date().toISOString(), envId: activeEnv.id }]);

        if (insertError) {
            console.error("Error inserting announcement:", insertError.message);
            return NextResponse.json({ error: insertError.message }, { status: 500 });
        }

        return NextResponse.json({ message: "Announcement created successfully!" }, { status: 201 });

    } catch (err) {
        console.error("Unexpected Server Error:", err);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
