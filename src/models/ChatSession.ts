import mongoose, { Schema, Document, Types } from "mongoose";

export interface IChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
}

export interface IChatSession extends Document {
  sessionId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  messages: IChatMessage[];
  extractedState: Record<string, unknown>;
  status: "active" | "completed" | "escalated" | "needs_a_person";
  order: Types.ObjectId | null;
  lastMessageAt: Date;
}

const chatSessionSchema = new Schema<IChatSession>(
  {
    sessionId: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, trim: true },
    customerPhone: { type: String, trim: true },
    customerAddress: { type: String, trim: true },
    messages: [
      {
        role: { type: String, enum: ["user", "assistant", "system"], required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
    extractedState: { type: Schema.Types.Mixed, default: {} },
    status: {
      type: String,
      enum: ["active", "completed", "escalated", "needs_a_person"],
      default: "active",
      index: true,
    },
    order: { type: Schema.Types.ObjectId, ref: "Order", index: true },
    lastMessageAt: { type: Date, index: true },
  },
  { timestamps: true }
);

export const ChatSession =
  mongoose.models.ChatSession ||
  mongoose.model<IChatSession>("ChatSession", chatSessionSchema);

export type ChatSessionDoc = InstanceType<typeof ChatSession>;
