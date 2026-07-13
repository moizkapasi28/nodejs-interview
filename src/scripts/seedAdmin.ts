import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { UserModel } from "../models/user.model";
import logger from "../config/logger";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/nodejs-interview";

const seedAdmin = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    logger.info("MongoDB connected for seeding");

    const adminEmail = "admin@yopmail.com";
    const adminPassword = "admin123";
    const adminName = "Super Admin";

    const existingAdmin = await UserModel.findOne({ email: adminEmail });
    if (existingAdmin) {
      logger.info("Admin user already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    await UserModel.create({
      fullName: adminName,
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    });

    logger.info("Admin user seeded successfully");
    process.exit(0);
  } catch (error) {
    logger.error("Seeding error:");
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();
