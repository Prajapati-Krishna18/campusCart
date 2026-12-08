import mongoose from "mongoose";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { isPositivePrice, isValidEmail, isValidImageUrl } from "@/lib/validation";
import Enquiry from "@/models/Enquiry";
import Favorite from "@/models/Favorite";
import Product from "@/models/Product";

const ALLOWED_CONDITIONS = ["Like New", "Good", "Used"] as const;
const ALLOWED_STATUSES = ["Available", "Reserved", "Sold"] as const;
const REQUIRED_TEXT_FIELDS = [
  "title",
  "description",
  "category",
  "sellerName",
] as const;

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET /api/products/[id] - Get one product by ID
export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    await connectDB();
    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ product }, { status: 200 });
  } catch (error) {
    console.error("GET /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}

// PUT /api/products/[id] - Update a product by ID
export async function PUT(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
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

    const updates: Record<string, unknown> = {};

    for (const field of REQUIRED_TEXT_FIELDS) {
      if (body[field] !== undefined) {
        const value =
          typeof body[field] === "string" ? body[field].trim() : "";
        if (!value) {
          return NextResponse.json(
            { error: `${field} cannot be empty` },
            { status: 400 }
          );
        }
        updates[field] = value;
      }
    }

    if (body.price !== undefined) {
      if (!isPositivePrice(body.price)) {
        return NextResponse.json(
          { error: "Price must be a positive number greater than 0" },
          { status: 400 }
        );
      }
      updates.price = Number(body.price);
    }

    if (body.condition !== undefined) {
      const condition =
        typeof body.condition === "string" ? body.condition.trim() : "";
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
      updates.condition = condition;
    }

    if (body.status !== undefined) {
      const status = typeof body.status === "string" ? body.status.trim() : "";
      if (
        !ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])
      ) {
        return NextResponse.json(
          { error: "Status must be one of: Available, Reserved, Sold" },
          { status: 400 }
        );
      }
      updates.status = status;
    }

    if (body.image !== undefined) {
      const image = typeof body.image === "string" ? body.image.trim() : "";
      if (!isValidImageUrl(image)) {
        return NextResponse.json(
          { error: "Image URL must be a valid http or https URL" },
          { status: 400 }
        );
      }
      updates.image = image;
    }

    if (body.sellerEmail !== undefined) {
      const sellerEmail =
        typeof body.sellerEmail === "string" ? body.sellerEmail.trim() : "";
      if (!sellerEmail || !isValidEmail(sellerEmail)) {
        return NextResponse.json(
          { error: "Please enter a valid seller email address" },
          { status: 400 }
        );
      }
      updates.sellerEmail = sellerEmail;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "No valid fields provided for update" },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Product updated successfully", product },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/products/[id] error:", error);

    if (error instanceof Error && error.name === "ValidationError") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

// DELETE /api/products/[id] - Delete a product by ID
export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    await connectDB();
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    await Promise.all([
      Favorite.deleteMany({ productId: product._id }),
      Enquiry.deleteMany({ productId: product._id }),
    ]);

    return NextResponse.json(
      { message: "Product deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/products/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete product" },
      { status: 500 }
    );
  }
}
