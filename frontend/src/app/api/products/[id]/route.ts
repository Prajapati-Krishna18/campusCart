import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import connectDB from "@/lib/db";
import { isPositivePrice, isValidImageUrl } from "@/lib/validation";
import Enquiry from "@/models/Enquiry";
import Favorite from "@/models/Favorite";
import Product, { type IProduct } from "@/models/Product";
import type { AuthUser } from "@/types/user";

const ALLOWED_CONDITIONS = ["Like New", "Good", "Used"] as const;
const ALLOWED_STATUSES = ["Available", "Reserved", "Sold"] as const;
const REQUIRED_TEXT_FIELDS = ["title", "description", "category"] as const;

type RouteContext = {
  params: Promise<{ id: string }>;
};

function isProductOwner(product: IProduct, user: AuthUser): boolean {
  if (product.sellerId) {
    return product.sellerId.toString() === user._id;
  }
  return product.sellerEmail.toLowerCase() === user.email.toLowerCase();
}

// GET /api/products/[id] - Get one product by ID (public)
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

// PUT /api/products/[id] - Update a product by ID (owning seller only)
export async function PUT(request: Request, { params }: RouteContext) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    if (user.role !== "seller") {
      return NextResponse.json(
        { error: "Only seller accounts can update products" },
        { status: 403 }
      );
    }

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

    await connectDB();

    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    if (!isProductOwner(existingProduct, user)) {
      return NextResponse.json(
        { error: "You are not authorized to edit another seller's product" },
        { status: 403 }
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

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { error: "No valid fields provided for update" },
        { status: 400 }
      );
    }

    const product = await Product.findByIdAndUpdate(id, updates, {
      returnDocument: "after",
      runValidators: true,
    });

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

// DELETE /api/products/[id] - Delete a product by ID (owning seller only)
export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    if (user.role !== "seller") {
      return NextResponse.json(
        { error: "Only seller accounts can delete products" },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    if (!isProductOwner(existingProduct, user)) {
      return NextResponse.json(
        { error: "You are not authorized to delete another seller's product" },
        { status: 403 }
      );
    }

    await Product.findByIdAndDelete(id);

    await Promise.all([
      Favorite.deleteMany({ productId: existingProduct._id }),
      Enquiry.deleteMany({ productId: existingProduct._id }),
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
