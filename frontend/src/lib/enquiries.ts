import type mongoose from "mongoose";
import type { IEnquiry } from "@/models/Enquiry";

export interface PopulatedProductInfo {
  _id: mongoose.Types.ObjectId;
  title?: string;
  price?: number;
  image?: string;
}

export type EnquiryWithProduct = Omit<IEnquiry, "productId"> & {
  productId: PopulatedProductInfo | null;
};

export function formatEnquiry(item: EnquiryWithProduct) {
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
}
