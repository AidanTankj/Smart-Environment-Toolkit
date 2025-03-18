import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Import Prisma client

export async function GET(req: NextRequest) {
  try {
    // Get `id` from the query parameters
    const { searchParams } = new URL(req.url);
    const envId = searchParams.get("id");

    if (!envId || isNaN(Number(envId))) {
      return NextResponse.json(
        { error: "ID parameter is required and must be a number" },
        { status: 400 },
      );
    }

    console.log("Fetching entities for envId:", envId);

    // Fetch all entities related to the environment ID
    const entities = await prisma.envData.findMany({
      where: { envId: Number(envId) },
      select: {
        id: true,
        name: true,
        surname: true,
        role: true,
        picoId: true,
        zoneN: true,
      },
    });

    console.log("Fetched Entities:", entities);

    if (!entities.length) {
      return NextResponse.json(
        { error: "No entities found for this envId" },
        { status: 404 },
      );
    }

    // Group entities by type
    const groupedEntities: Record<string, any[]> = {};

    entities.forEach((entity) => {
      if (!groupedEntities[entity.role]) {
        groupedEntities[entity.role] = [];
      }
      groupedEntities[entity.role].push(entity);
    });

    return NextResponse.json(
      { envId, entities: groupedEntities },
      { status: 200 },
    );
  } catch (error: any) {
    console.error("Error fetching entities:", error.message, error.stack);

    return NextResponse.json(
      { error: "Internal Server Error", details: error.message },
      { status: 500 },
    );
  }
}
