import mongoose from "mongoose";
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { formatEnquiry, type PopulatedProductInfo } from "@/lib/enquiries";
import Enquiry from "@/models/Enquiry";

const ALLOWED_STATUSES = ["pending", "accepted", "rejected"] as const;

type RouteContext = {
  params: Promise<{ id: string }>;
};

// GET /api/enquiries/[id] - Fetch one enquiry
export async function GET(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid enquiry ID" },
        { status: 400 }
      );
    }

    await connectDB();
    const enquiry = await Enquiry.findById(id).populate<{
      productId: PopulatedProductInfo | null;
    }>("productId", "title price image");

    if (!enquiry) {
      return NextResponse.json(
        { error: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { enquiry: formatEnquiry(enquiry) },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/enquiries/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch enquiry" },
      { status: 500 }
    );
  }
}

// PUT /api/enquiries/[id] - Update enquiry status
export async function PUT(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid enquiry ID" },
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

    const status =
      typeof body.status === "string" ? body.status.trim().toLowerCase() : "";

    if (
      !ALLOWED_STATUSES.includes(status as (typeof ALLOWED_STATUSES)[number])
    ) {
      return NextResponse.json(
        { error: "Status must be one of: pending, accepted, rejected" },
        { status: 400 }
      );
    }

    await connectDB();

    const enquiry = await Enquiry.findByIdAndUpdate(
      id,
      { status },
      { returnDocument: "after", runValidators: true }
    );

    if (!enquiry) {
      return NextResponse.json(
        { error: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Enquiry updated successfully", enquiry },
      { status: 200 }
    );
  } catch (error) {
    console.error("PUT /api/enquiries/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to update enquiry" },
      { status: 500 }
    );
  }
}

// DELETE /api/enquiries/[id] - Delete an enquiry
export async function DELETE(_request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: "Invalid enquiry ID" },
        { status: 400 }
      );
    }

    await connectDB();
    const enquiry = await Enquiry.findByIdAndDelete(id);

    if (!enquiry) {
      return NextResponse.json(
        { error: "Enquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Enquiry deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("DELETE /api/enquiries/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to delete enquiry" },
      { status: 500 }
    );
  }
}
