import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function POST(req: NextRequest) {
  try {
    const { picoId, role, envId } = await req.json();

    if (!picoId || !role || !envId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const { error } = await supabase
      .from("EnvData")
      .update({ role })
      .eq("picoId", picoId)
      .eq("envId", envId);

    if (error) {
      return NextResponse.json({ error: "Failed to update role" }, { status: 500 });
    }

    return NextResponse.json({ message: "Role updated successfully!" }, { status: 200 });
  } catch (err) {
    console.error("Error updating role:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
