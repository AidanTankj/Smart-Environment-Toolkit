import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || "this-might-be-a-secure-code-lol";

export async function middleware(req: NextRequest) {
  // Define the paths you want to protect
  const protectedPaths = [
    "/api/protected-route",
    "/api/another-protected-route",
  ];

  // Check if the current path is a protected route
  if (protectedPaths.some((path) => req.nextUrl.pathname.startsWith(path))) {
    // Get the token from cookies
    const token = req.cookies.get("jwt")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized: No token provided" },
        { status: 401 },
      );
    }

    try {
      // Verify the token
      const decoded = jwt.verify(token, SECRET_KEY);

      // Pass the user info in headers
      req.headers.set("user", JSON.stringify(decoded));

      return NextResponse.next(); // Allow access if the token is valid
    } catch (error) {
      return NextResponse.json(
        { error: "Forbidden: Invalid or expired token" },
        { status: 403 },
      );
    }
  }

  return NextResponse.next(); // Allow access for non-protected routes
}
