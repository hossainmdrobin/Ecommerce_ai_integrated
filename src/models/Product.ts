import mongoose, { Schema, Document, Types } from "mongoose";

export interface IProduct extends Document {
  sku: string;
  title: string;
  slug: string;
  aliases: string[];
  description: string;
  category: string;
  images: string[];
  basePrice: number;
  isActive: boolean;
}

const productSchema = new Schema<IProduct>(
  {
    sku: { type: String, required: true, unique: true, index: true, trim: true, uppercase: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, index: true, lowercase: true },
    aliases: { type: [String], default: [] },
    description: { type: String, trim: true },
    category: { type: String, index: true, default: "general" },
    images: { type: [String], default: [] },
    basePrice: { type: Number, min: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Product =
  mongoose.models.Product || mongoose.model<IProduct>("Product", productSchema);

export type ProductDoc = InstanceType<typeof Product>;
export type ProductId = Types.ObjectId;
