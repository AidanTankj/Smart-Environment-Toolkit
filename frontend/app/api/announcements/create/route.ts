import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; 

export async function POST(req: NextRequest): Promise<NextResponse> {
    try {
        const { title, content } = await req.json();

        if (!title || !content) {
            return NextResponse.json({ error: "Title and content are required." }, { status: 400 });
        }

        // ✅ Get the active environment
        const activeEnv = await prisma.envSettings.findFirst({
            where: { isActive: true },
            select: { id: true },
        });

        if (!activeEnv) {
            return NextResponse.json({ error: "No active environment found" }, { status: 404 });
        }

        // ✅ Insert new announcement
        const newAnnouncement = await prisma.announcements.create({
            data: {
                title,
                content,
                date: new Date().toISOString(),
                envId: activeEnv.id,
            },
        });

        return NextResponse.json(
            { message: "Announcement created successfully!", announcement: newAnnouncement },
            { status: 201 }
        );
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "An unknown error occurred";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
