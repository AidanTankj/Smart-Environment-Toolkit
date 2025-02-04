import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { decryptPassword } from "@/lib/secure-password";

// Define the API handler
export async function GET(req: NextRequest): Promise<NextResponse> {
  if (req.method !== "GET") {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
  }

  try {
    // Confirm that the user is logged in
    const user = JSON.parse(req.headers.get("user") || "{}");

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized access" },
        { status: 401 },
      );
    }

    // Get the staff details
    console.log("Getting all staff details");
    const allStaffs = await prisma.staffs.findMany({
      select: {
        staffId: true,
        username: true,
        password: true,
        iv: true,
      },
    });

    const decryptedStaffs = allStaffs.map((staff) => {
      if (!staff.password || !staff.iv) {
        console.warn(
          `Skipping decryption for staffId: ${staff.staffId} (Missing password or IV)`,
        );
        return {
          staffId: staff.staffId,
          username: staff.username,
          password: "N/A (Missing encrypted data)",
        };
      }

      let decryptedPassword;
      try {
        decryptedPassword = decryptPassword(staff.password, staff.iv);
      } catch (error) {
        console.error(`Decryption failed for staffId: ${staff.staffId}`, error);
        decryptedPassword = "Decryption Error";
      }

      return {
        staffId: staff.staffId,
        username: staff.username,
        password: decryptedPassword,
      };
    });

    // Return the token and user details
    const response = NextResponse.json(
      {
        message: "All staff locations",
        decryptedStaffs,
      },
      { status: 200 },
    );

    console.log("Returning all staff locations");
    return response;
  } catch (error: unknown) {
    // Safely handle the error by checking its type
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred";
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
