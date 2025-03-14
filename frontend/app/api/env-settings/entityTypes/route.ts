import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const envId = url.searchParams.get("envId");

  if (!envId) {
    return NextResponse.json({ error: "Missing envId parameter" }, { status: 400 });
  }

  try {
    const { data, error } = await supabase
  .from("envSettings")
  .select("entityTypes")
  .eq("id", envId)
  .single();

if (!data || !data.entityTypes || data.entityTypes.length === 0) {
  return NextResponse.json({ roles: [] }, { status: 200 });
}


    return NextResponse.json({ roles: data.entityTypes }, { status: 200 });
  } catch (err) {
    console.error("Error fetching roles:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
