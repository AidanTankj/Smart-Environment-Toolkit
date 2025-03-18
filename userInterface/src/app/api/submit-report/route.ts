import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

// Define the API handler
export async function POST(req: NextRequest): Promise<NextResponse> {

    const supabase: SupabaseClient = createClient(
        process.env.SUPABASE_URL as string,
        process.env.SUPABASE_KEY as string
    );

    if (req.method !== "POST") {
        return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
    }

    try {
        // Get the request body
        const body = await req.json();
        const { issueDate, issueType, issueDesc, zoneN } = body;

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

        // Validate input
        console.log("Validating issueDate, issueType, issueDesc and zoneN");
        if (!issueDate || !issueType || !issueDesc || !zoneN) {
            return NextResponse.json(
                { error: "Please provide all the required fields" },
                { status: 400 },
            );
        }

        const { error } = await supabase
            .from("Issues")
            .insert([{ issueDate, issueType, issueDesc, zoneN, envId: activeEnv.id }]);

        // Create a new issue
        console.log("Creating a new issue");
        if (error) {
            console.error("Error inserting issue:", error.message);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json(
            {
                message: "Issue created successfully",
            },
            { status: 201 },
        );
    } catch (error: unknown) {
        // Safely handle the error by checking its type
        const errorMessage =
            error instanceof Error ? error.message : "An unknown error occurred";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}