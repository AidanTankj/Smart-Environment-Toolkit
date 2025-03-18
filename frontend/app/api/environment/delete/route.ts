import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Adjust the import path if necessary

export async function DELETE(req: NextRequest) {
  try {
    // Get `id` from the query parameters
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { error: "ID parameter is required" },
        { status: 400 },
      );
    }

    // Convert id to a number
    const idAsNumber = parseInt(id, 10);

    console.log(`🗑️ Deleting environment with ID: ${id}`);

    // Check if the environment exists
    const existingEnvironment = await prisma.envSettings.findUnique({
      where: { id: idAsNumber },
    });

    if (!existingEnvironment) {
      return NextResponse.json(
        { error: `No environment found for ID: ${id}` },
        { status: 404 },
      );
    }

    // Delete the environment
    await prisma.envSettings.delete({
      where: { id: idAsNumber },
    });

    console.log(`✅ Environment '${id}' deleted successfully.`);
    return NextResponse.json(
      { message: `Environment '${id}' deleted successfully.` },
      { status: 200 },
    );
  } catch (error) {
    console.error("❌ Error deleting environment:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
