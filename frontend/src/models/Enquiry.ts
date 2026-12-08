import mongoose, { Document, Model, Schema } from "mongoose";

export interface IEnquiry extends Document {
  productId: mongoose.Types.ObjectId;
  productTitle: string;
  buyerName: string;
  buyerEmail: string;
  sellerEmail: string;
  message: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>({
  productId: {
    type: Schema.Types.ObjectId,
    ref: "Product",
    required: [true, "Product ID is required"],
  },
  productTitle: {
    type: String,
    required: [true, "Product title is required"],
    trim: true,
  },
  buyerName: {
    type: String,
    required: [true, "Buyer name is required"],
    trim: true,
  },
  buyerEmail: {
    type: String,
    required: [true, "Buyer email is required"],
    trim: true,
    lowercase: true,
  },
  sellerEmail: {
    type: String,
    trim: true,
    lowercase: true,
    default: "",
  },
  message: {
    type: String,
    required: [true, "Message is required"],
    trim: true,
    maxlength: 1000,
  },
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Enquiry: Model<IEnquiry> =
  mongoose.models.Enquiry || mongoose.model<IEnquiry>("Enquiry", EnquirySchema);

export default Enquiry;
