import mongoose, { Document, Model, Schema } from "mongoose";

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  category: string;
  condition: "Like New" | "Good" | "Used";
  image: string;
  sellerId?: mongoose.Types.ObjectId;
  sellerName: string;
  sellerEmail: string;
  status: "Available" | "Reserved" | "Sold";
  createdAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  title: {
    type: String,
    required: [true, "Product title is required"],
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    required: [true, "Product description is required"],
    trim: true,
    maxlength: 1000,
  },
  price: {
    type: Number,
    required: [true, "Product price is required"],
    validate: {
      validator: (value: number) => value > 0,
      message: "Price must be greater than 0",
    },
  },
  category: {
    type: String,
    required: [true, "Category is required"],
    trim: true,
  },
  condition: {
    type: String,
    required: [true, "Product condition is required"],
    enum: ["Like New", "Good", "Used"],
  },
  image: {
    type: String,
    trim: true,
    default: "",
  },
  sellerId: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  sellerName: {
    type: String,
    required: [true, "Seller name is required"],
    trim: true,
  },
  sellerEmail: {
    type: String,
    trim: true,
    lowercase: true,
    default: "",
  },
  status: {
    type: String,
    enum: ["Available", "Reserved", "Sold"],
    default: "Available",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
