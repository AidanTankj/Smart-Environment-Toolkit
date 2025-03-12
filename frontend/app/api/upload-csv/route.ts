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
        
        
        

        // Extract table name from filename
        let tableName = sanitize(file.name.split(".")[0].replace(/\s+/g, "_").toLowerCase());
        if (!tableName.match(/^[a-zA-Z0-9_]+$/)) {
            return NextResponse.json({ error: "Invalid filename for table creation" }, { status: 400 });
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

        // Call Supabase function to create table
        const { error: createTableError } = await supabase.rpc("create_table_from_csv", {
            table_name: tableName,
            columns: columnNames,
        });
        
        if (createTableError) {
            console.error("Table creation failed:", createTableError);
            return NextResponse.json({ error: createTableError.message }, { status: 500 });
        }

        if (createTableError) {
            return NextResponse.json({ error: "Table creation failed" }, { status: 500 });
        }

        const { error: insertError } = await supabase.from(tableName).insert(records);

        if (insertError) {
            console.error("Insert error:", insertError.message);
            console.error("Insert data preview:", JSON.stringify(records, null, 2));
            return NextResponse.json({ error: insertError.message }, { status: 500 });
        }


        if (insertError) {
            return NextResponse.json({ error: "Data insertion failed" }, { status: 500 });
        }

        return NextResponse.json({ message: `Table '${tableName}' created and data inserted successfully` }, { status: 200 });
        

    } catch (error) {
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}