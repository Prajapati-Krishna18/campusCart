import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth";
import connectDB from "@/lib/db";
import { isValidEmail } from "@/lib/validation";
import User from "@/models/User";
import type { AuthUser, UserRole } from "@/types/user";

const ALLOWED_ROLES: UserRole[] = ["buyer", "seller"];

// POST /api/auth/signup - Register a new user
export async function POST(request: Request) {
  try {
    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body" },
        { status: 400 }
      );
    }

    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const confirmPassword =
      typeof body.confirmPassword === "string" ? body.confirmPassword : "";
    const role =
      typeof body.role === "string"
        ? (body.role.trim().toLowerCase() as UserRole)
        : "buyer";

    if (!fullName || !email || !password || !confirmPassword) {
      return NextResponse.json(
        {
          error:
            "Full name, email, password, and confirm password are required",
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 }
      );
    }

    if (!ALLOWED_ROLES.includes(role)) {
      return NextResponse.json(
        { error: "Role must be either buyer or seller" },
        { status: 400 }
      );
    }

    await connectDB();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const createdUser = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role,
    });

    const safeUser: AuthUser = {
      _id: createdUser._id.toString(),
      fullName: createdUser.fullName,
      email: createdUser.email,
      role: createdUser.role,
      createdAt: createdUser.createdAt.toISOString(),
    };

    const response = NextResponse.json(
      { message: "Account created successfully", user: safeUser },
      { status: 201 }
    );

    setSessionCookie(response, safeUser);

    return response;
  } catch (error) {
    console.error("POST /api/auth/signup error:", error);
    return NextResponse.json(
      { error: "Failed to create account" },
      { status: 500 }
    );
  }
}
