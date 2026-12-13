import mongoose, { Schema, Document } from "mongoose";

export interface IOwner extends Document {
  email: string;
  passwordHash: string;
  role: "admin" | "owner";
  isActive: boolean;
  lastLoginAt: Date;
}

const ownerSchema = new Schema<IOwner>(
  {
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin", "owner"], default: "owner" },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

export const Owner =
  mongoose.models.Owner || mongoose.model<IOwner>("Owner", ownerSchema);

export type OwnerDoc = InstanceType<typeof Owner>;
