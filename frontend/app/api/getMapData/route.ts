import { NextResponse } from "next/server";

// Simulated database function (replace with real database query)
async function fetchDataFromDB() {
  return [
    { passenger: 120, staff: 10, luggage: 300, temperature:33},
    { passenger: 80, staff: 8, luggage: 250, temperature:33 },
    { passenger: 150, staff: 12, luggage: 400, temperature:33 },
    { passenger: 60, staff: 6, luggage: 150 , temperature:33},
    { passenger: 90, staff: 9, luggage: 270, temperature:33 },
    { passenger: 110, staff: 11, luggage: 320 , temperature:33},
  ];
}

export async function GET() {
  try {
    const data = await fetchDataFromDB();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}
