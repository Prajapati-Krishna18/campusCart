import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import connectDB from "@/lib/db";
import User from "@/models/User";

// GET /api/auth/me - Get currently logged-in user
export async function GET() {
  try {
    const sessionUser = await getCurrentUser();
    if (!sessionUser) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    await connectDB();
    const dbUser = await User.findById(sessionUser._id).select("-password");

    if (!dbUser) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json(
      {
        user: {
          _id: dbUser._id.toString(),
          fullName: dbUser.fullName,
          email: dbUser.email,
          role: dbUser.role,
          createdAt: dbUser.createdAt.toISOString(),
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/auth/me error:", error);
    return NextResponse.json({ user: null }, { status: 200 });
  }
}
