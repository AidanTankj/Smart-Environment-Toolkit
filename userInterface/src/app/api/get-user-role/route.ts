import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL as string,
  process.env.SUPABASE_KEY as string
);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const device_id = searchParams.get("device_id");

  if (!device_id) {
    return NextResponse.json({ error: "Device ID is required" }, { status: 400 });
  }

  try {
    const { data, error } = await supabase
      .from("Picos") // Change this to your user table
      .select("role")
      .eq("picoId", device_id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json(data, { status: 200 });

  } catch (error) {
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
