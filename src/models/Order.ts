import mongoose, { Schema, Document, Types } from "mongoose";

export interface IOrderItem {
  product: Types.ObjectId;
  variant: Types.ObjectId;
  size: string;
  quantity: number;
  price: number;
  title: string;
}

export interface IOrder extends Document {
  orderNumber: string;
  customer: { name: string; phone: string; address: string };
  items: IOrderItem[];
  total: number;
  status: "confirmed" | "needs_a_person" | "cancelled" | "fulfilled";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod: string;
  confirmedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customer: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      address: { type: String, required: true },
    },
    items: [
      {
        product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        variant: { type: Schema.Types.ObjectId, ref: "Variant", required: true },
        size: { type: String, required: true },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true },
        title: { type: String, required: true },
      },
    ],
    total: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["confirmed", "needs_a_person", "cancelled", "fulfilled"],
      default: "confirmed",
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
      index: true,
    },
    paymentMethod: { type: String, trim: true },
    confirmedAt: { type: Date },
  },
  { timestamps: true }
);

export const Order =
  mongoose.models.Order || mongoose.model<IOrder>("Order", orderSchema);

export type OrderDoc = InstanceType<typeof Order>;
