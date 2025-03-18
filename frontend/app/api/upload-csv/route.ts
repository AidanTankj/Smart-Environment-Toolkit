import { NextRequest, NextResponse } from "next/server";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import * as XLSX from "xlsx";
import { parse } from "csv-parse/sync";
import sanitize from "sanitize-filename"; // Prevent SQL injection via filenames

export async function POST(req: Request) {
    try {
        const supabase: SupabaseClient = createClient(
            process.env.SUPABASE_URL as string,
            process.env.SUPABASE_KEY as string
        );

        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        let records;
        let columnNames;

        if (file.name.endsWith(".csv")) {
            // Handle CSV files
            const text = await file.text();
            records = parse(text, {
                columns: true, // First row as column names
                skip_empty_lines: true,
            });

            if (records.length === 0) {
                return NextResponse.json({ error: "CSV file is empty" }, { status: 400 });
            }

            columnNames = Object.keys(records[0]);

        } else if (file.name.endsWith(".xlsx") || file.name.endsWith(".xls")) {
            // Handle Excel files
            const arrayBuffer = await file.arrayBuffer();
            const workbook = XLSX.read(arrayBuffer, { type: "array" });
            const sheetName = workbook.SheetNames[0]; // Read first sheet
            const sheet = workbook.Sheets[sheetName];
            records = XLSX.utils.sheet_to_json(sheet);

            if (records.length === 0) {
                return NextResponse.json({ error: "Excel file is empty" }, { status: 400 });
            }

            columnNames = Object.keys(records[0] as Record<string, any>);
        } else {
            return NextResponse.json({ error: "Unsupported file format. Please upload a CSV or Excel file." }, { status: 400 });
        }

        // ✅ Ensure every record has `envId = 1`
        const formattedRecords = records.map((record: { [x: string]: any; }) => ({
            envId: 37, // Force envId = 1
            name: record["name"] || "", 
            surname: record["surname"] || "",
            role: record["role"] || "",
            picoId: record["picoId"] ? Number(record["picoId"]) : null,  // Convert to integer
            zoneN: record["zoneN"] || "", // Match correct field names
        }));
        

        console.log("Formatted Records:", JSON.stringify(formattedRecords, null, 2)); // Debugging output

        // ✅ Insert records into `EnvData` table instead of creating a new table
        const { error: insertError } = await supabase.from("EnvData").insert(formattedRecords);

        if (insertError) {
            console.error("Insert error:", insertError.message);
            console.error("Insert data preview:", JSON.stringify(formattedRecords, null, 2));
            return NextResponse.json({ error: insertError.message }, { status: 500 });
        }

        return NextResponse.json({ message: `Data inserted into 'EnvData' successfully` }, { status: 200 });

    } catch (error) {
        console.error("Server Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
