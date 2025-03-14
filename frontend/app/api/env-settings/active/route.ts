import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("envSettings")
      .select("id")
      .eq("isActive", true)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "No active environment found" }, { status: 404 });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    console.error("Error fetching active environment:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
