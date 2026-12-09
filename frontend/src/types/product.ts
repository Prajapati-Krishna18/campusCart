export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  condition: "Like New" | "Good" | "Used";
  image: string;
  sellerId?: string;
  sellerName: string;
  sellerEmail: string;
  status: "Available" | "Reserved" | "Sold";
  createdAt: string;
}
