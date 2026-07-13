import { addToCart, getCart } from "@/controllers/cart.controller";
import { cartIdentity } from "@/middleware/cartIdentity.middleware";
import validate from "@/middleware/validate.middleware";
import { asyncHandler } from "@/utils/asyncHandler.util";
import { addToCartSchema } from "@/validations/cart.validations";
import { Router } from "express";

const cartRouter = Router();

cartRouter.post(
  "/",
  cartIdentity,
  validate(addToCartSchema),
  asyncHandler(addToCart),
);

cartRouter.get("/", cartIdentity, asyncHandler(getCart));

export default cartRouter;
