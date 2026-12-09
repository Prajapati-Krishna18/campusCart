import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import connectDB from "@/lib/db";
import {
  isPositivePrice,
  isValidImageUrl,
} from "@/lib/validation";
import Product from "@/models/Product";

const ALLOWED_CONDITIONS = ["Like New", "Good", "Used"] as const;
const ALLOWED_STATUSES = ["Available", "Reserved", "Sold"] as const;

// GET /api/products - Get all products (public) or seller's own products (?mine=true)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mine = searchParams.get("mine") === "true";
    const sellerEmail = searchParams.get("sellerEmail")?.trim().toLowerCase();

    if (mine) {
      const user = await getCurrentUser();
      if (!user) {
        return NextResponse.json(
          { error: "Authentication required" },
          { status: 401 }
        );
      }

      await connectDB();

      const products = await Product.find({
        $or: [{ sellerId: user._id }, { sellerEmail: user.email }],
      }).sort({ createdAt: -1 });

      return NextResponse.json({ products }, { status: 200 });
    }

    await connectDB();

    const filter = sellerEmail ? { sellerEmail } : {};
    const products = await Product.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products - Add a new product (authenticated sellers only)
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Please log in to publish a product" },
        { status: 401 }
      );
    }

    if (user.role !== "seller") {
      return NextResponse.json(
        { error: "Only seller accounts can list products" },
        { status: 403 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request body" },
        { status: 400 }
      );
    }

    const title = typeof body.title === "string" ? body.title.trim() : "";
    const description =
      typeof body.description === "string" ? body.description.trim() : "";
    const category =
      typeof body.category === "string" ? body.category.trim() : "";
    const condition =
      typeof body.condition === "string" ? body.condition.trim() : "";
    const image = typeof body.image === "string" ? body.image.trim() : "";
    const status =
      typeof body.status === "string" ? body.status.trim() : "Available";
    const price = Number(body.price);

    if (!title || !description || !category || !condition) {
      return NextResponse.json(
        {
          error:
            "title, description, category, condition, and price are required",
        },
        { status: 400 }
      );
    }

    if (!isPositivePrice(body.price)) {
      return NextResponse.json(
        { error: "Price must be a positive number greater than 0" },
        { status: 400 }
      );
    }

    if (!isValidImageUrl(image)) {
      return NextResponse.json(
        { error: "Image URL must be a valid http or https URL" },
        { status: 400 }
      );
    }

    if (
      !ALLOWED_CONDITIONS.includes(
        condition as (typeof ALLOWED_CONDITIONS)[number]
      )
    ) {
      return NextResponse.json(
        { error: "Condition must be one of: Like New, Good, Used" },
        { status: 400 }
      );
    }

    if (
      !ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])
    ) {
      return NextResponse.json(
        { error: "Status must be one of: Available, Reserved, Sold" },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.create({
      title,
      description,
      price,
      category,
      condition: condition as (typeof ALLOWED_CONDITIONS)[number],
      image,
      sellerId: user._id,
      sellerName: user.fullName,
      sellerEmail: user.email,
      status: status as (typeof ALLOWED_STATUSES)[number],
    });

    return NextResponse.json(
      { message: "Product created successfully", product },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/products error:", error);

    if (error instanceof Error && error.name === "ValidationError") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
