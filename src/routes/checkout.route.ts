import { checkout } from "@/controllers/checkout.controller";
import { authenticate } from "@/middleware/authentication.middleware";
import { asyncHandler } from "@/utils/asyncHandler.util";
import { Router } from "express";

const checkoutRouter = Router();

checkoutRouter.post("/", authenticate, asyncHandler(checkout));

export default checkoutRouter;
