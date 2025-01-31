import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "your-secret-key-very-long";

export async function GET(req: NextRequest): Promise<NextResponse> {
  const token = req.cookies.get("jwt")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    // Decode JWT
    const decoded = jwt.verify(token, SECRET_KEY) as {
      id: string;
      username: string;
      role: string;
    };

    return NextResponse.json(
      {
        message: "User authenticated",
        user: {
          id: decoded.id,
          username: decoded.username,
          role: decoded.role,
        },
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({ error: "Invalid token" }, { status: 403 });
  }
}
