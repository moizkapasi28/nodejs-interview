import mongoose, { Document, Schema, Types } from "mongoose";
import { ICartItem } from "./cart.model";

export interface IOrder extends Document {
  userId: Types.ObjectId | null;
  items: ICartItem[];
  totalAmount: number;
  paymentStatus: "pending" | "completed" | "failed";
  paymentIntentId: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const orderSchema = new Schema<IOrder>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true },
      },
    ],
    totalAmount: { type: Number, required: true },
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
    paymentIntentId: { type: String, default: null },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

export const OrderModel = mongoose.model<IOrder>("Order", orderSchema);
