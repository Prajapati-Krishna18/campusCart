export interface Enquiry {
  _id: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  productImage: string;
  buyerName: string;
  buyerEmail: string;
  sellerEmail: string;
  message: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}
