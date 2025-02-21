import { NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

  export async function GET(req: Request) {
    const supabase: SupabaseClient = createClient(
        process.env.SUPABASE_URL as string,
        process.env.SUPABASE_KEY as string
      ); 
      
    try {
      const url = new URL(req.url);
      const device_id = url.searchParams.get("device_id");
  
      if (!device_id) {
        return NextResponse.json({ error: "Missing device_id" }, { status: 400 });
      }
  
      const { data, error } = await supabase
        .from("Luggages")
        .select("*")
        .eq("device_id", device_id);
  
      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }
  
      return NextResponse.json({ luggage: data }, { status: 200 });
    } catch (error) {
      console.error("Luggage Update API Error:", error);
      return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
  }