import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "POST") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    const { issueId } = await req.json();

    if (!issueId) {
      return NextResponse.json(
        { error: "Issue ID is required" },
        { status: 400 },
      );
    }

    console.log(`Triggering alert for Issue ID: ${issueId}`);

    // Example: Update issue status in DB (if applicable)
    await prisma.issues.update({
      where: { issueId },
      data: { alert: true },
    });

    return NextResponse.json({ message: "Alert triggered successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
