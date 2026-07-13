import mongoose, { Document, Schema, Types } from "mongoose";

export interface IToken extends Document {
  userId: Types.ObjectId | null;
  jti: string;
  type: "access" | "refresh";
  expiresAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const tokenSchema = new Schema<IToken>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    jti: { type: String, default: null },
    type: { type: String, enum: ["access", "refresh"], default: "access" },
    expiresAt: { type: Date, default: null },
  },
  {
    versionKey: false,
    timestamps: true,
  },
);

export const TokenModel = mongoose.model<IToken>("Token", tokenSchema);
