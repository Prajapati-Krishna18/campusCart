import mongoose from "mongoose";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Enquiry from "@/models/Enquiry";
import Product from "@/models/Product";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface PopulatedProduct {
  _id: mongoose.Types.ObjectId;
  title?: string;
  price?: number;
  image?: string;
}

// GET /api/enquiries - Fetch all enquiries
export async function GET(request: Request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const sellerEmail = searchParams.get("sellerEmail")?.trim().toLowerCase();

    const filter = sellerEmail ? { sellerEmail } : {};

    const enquiries = await Enquiry.find(filter)
      .populate<{ productId: PopulatedProduct | null }>(
        "productId",
        "title price image"
      )
      .sort({ createdAt: -1 });

    const formattedEnquiries = enquiries.map((item) => {
      const populated =
        item.productId && typeof item.productId === "object"
          ? item.productId
          : null;

      return {
        _id: item._id.toString(),
        productId: populated ? populated._id.toString() : "",
        productTitle: item.productTitle || populated?.title || "Product",
        productPrice: populated?.price ?? 0,
        productImage: populated?.image ?? "",
        buyerName: item.buyerName,
        buyerEmail: item.buyerEmail,
        sellerEmail: item.sellerEmail,
        message: item.message,
        status: item.status,
        createdAt: item.createdAt,
      };
    });

    return NextResponse.json({ enquiries: formattedEnquiries }, { status: 200 });
  } catch (error) {
    console.error("GET /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Failed to fetch enquiries" },
      { status: 500 }
    );
  }
}

// POST /api/enquiries - Create a new enquiry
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

    const productId =
      typeof body.productId === "string" ? body.productId.trim() : "";
    const buyerName =
      typeof body.buyerName === "string" ? body.buyerName.trim() : "";
    const buyerEmail =
      typeof body.buyerEmail === "string"
        ? body.buyerEmail.trim().toLowerCase()
        : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    let productTitle =
      typeof body.productTitle === "string" ? body.productTitle.trim() : "";
    let sellerEmail =
      typeof body.sellerEmail === "string"
        ? body.sellerEmail.trim().toLowerCase()
        : "";

    if (!productId || !buyerName || !buyerEmail || !message) {
      return NextResponse.json(
        {
          error:
            "productId, buyerName, buyerEmail, and message are required",
        },
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(productId)) {
      return NextResponse.json(
        { error: "Invalid product ID" },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(buyerEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid buyer email address" },
        { status: 400 }
      );
    }

    if (sellerEmail && !EMAIL_REGEX.test(sellerEmail)) {
      return NextResponse.json(
        { error: "Invalid seller email address" },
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

    if (!productTitle) {
      productTitle = product.title;
    }

    if (!sellerEmail) {
      sellerEmail = product.sellerEmail || "";
    }

    const enquiry = await Enquiry.create({
      productId: product._id,
      productTitle,
      buyerName,
      buyerEmail,
      sellerEmail,
      message,
      status: "pending",
    });

    return NextResponse.json(
      { message: "Enquiry submitted successfully", enquiry },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/enquiries error:", error);

    if (error instanceof Error && error.name === "ValidationError") {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}
