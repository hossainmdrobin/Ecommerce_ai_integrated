import mongoose, { Schema, Document, Types } from "mongoose";

export interface IVariant extends Document {
  product: Types.ObjectId;
  size: string;
  sku: string;
  price: number;
  stock: number;
  isActive: boolean;
}

const variantSchema = new Schema<IVariant>(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true, index: true },
    size: { type: String, required: true, trim: true },
    sku: { type: String, unique: true, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const Variant =
  mongoose.models.Variant || mongoose.model<IVariant>("Variant", variantSchema);

export type VariantDoc = InstanceType<typeof Variant>;
