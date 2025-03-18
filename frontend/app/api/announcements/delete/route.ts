import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; 

export async function DELETE(req: NextRequest): Promise<NextResponse> {
    try {
        const { id } = await req.json();

        if (!id) {
            return NextResponse.json({ error: "Announcement ID is required" }, { status: 400 });
        }

        // Delete the announcement
        const deletedAnnouncement = await prisma.announcements.delete({
            where: { id },
        });

        return NextResponse.json(
            { message: "Announcement deleted successfully", deletedAnnouncement },
            { status: 200 }
        );
    } catch (error: unknown) {
        const errorMessage =
            error instanceof Error ? error.message : "An unknown error occurred";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
