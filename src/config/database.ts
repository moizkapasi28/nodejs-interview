import mongoose from "mongoose";
import logger from "./logger";
import { CartModel } from "@/models/cart.model";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/nodejs-interview";

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI);
    await CartModel.syncIndexes();

    logger.info("MongoDB connected successfully");
  } catch (error) {
    console.error(error);
    logger.error("MongoDB connection error:");
    process.exit(1);
  }
};

mongoose.connection.on("disconnected", () => {
  logger.info("MongoDB disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error(err);
  logger.error("MongoDB error:");
});
