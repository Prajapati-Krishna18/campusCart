import mongoose from "mongoose";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Favorite from "@/models/Favorite";
import Product from "@/models/Product";

// GET /api/favorites?clientId=... - Fetch favorite products for a client
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const clientId = searchParams.get("clientId")?.trim() || "";

    if (!clientId) {
      return NextResponse.json(
        { error: "clientId is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const favoriteDocs = await Favorite.find({ clientId })
      .populate("productId")
      .sort({ createdAt: -1 });

    const favorites = favoriteDocs
      .map((doc) => doc.productId)
      .filter((product) => product !== null);

    const favoriteIds = favorites.map((product) =>
      (product as { _id: mongoose.Types.ObjectId })._id.toString()
    );

    return NextResponse.json({ favorites, favoriteIds }, { status: 200 });
  } catch (error) {
    console.error("GET /api/favorites error:", error);
    return NextResponse.json(
      { error: "Failed to fetch favorites" },
      { status: 500 }
    );
  }
}

// POST /api/favorites - Save a product to favorites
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

    const clientId =
      typeof body.clientId === "string" ? body.clientId.trim() : "";
    const productId =
      typeof body.productId === "string" ? body.productId.trim() : "";

    if (!clientId || !productId) {
      return NextResponse.json(
        { error: "clientId and productId are required" },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    await connectDB();

    const product = await Product.findById(productId);
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const favorite = await Favorite.findOneAndUpdate(
      { clientId, productId: product._id },
      { clientId, productId: product._id },
      { upsert: true, returnDocument: "after" }
    );

    return NextResponse.json(
      { message: "Added to favorites", favorite, product },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/favorites error:", error);
    return NextResponse.json(
      { error: "Failed to add favorite" },
      { status: 500 }
    );
  }
}

// DELETE /api/favorites?clientId=...&productId=... - Remove a product from favorites
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let clientId = searchParams.get("clientId")?.trim() || "";
    let productId = searchParams.get("productId")?.trim() || "";

    if (!clientId || !productId) {
      try {
        const body = (await request.json()) as Record<string, unknown>;
        if (!clientId && typeof body.clientId === "string") {
          clientId = body.clientId.trim();
        }
        if (!productId && typeof body.productId === "string") {
          productId = body.productId.trim();
        }
      } catch {
        // No JSON body provided
      }
    }

    if (!clientId || !productId) {
      return NextResponse.json(
        { error: "clientId and productId are required" },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    await connectDB();

    await Favorite.findOneAndDelete({ clientId, productId });

    return NextResponse.json(
      { message: "Removed from favorites" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/favorites error:", error);
    return NextResponse.json(
      { error: "Failed to remove favorite" },
      { status: 500 }
    );
  }
}
