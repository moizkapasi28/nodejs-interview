import { addToCartService, getCartService } from "@/services/cart.service";
import { sendSuccess } from "@/utils/response.util";
import { addToCartPRoductDto } from "@/validations/cart.validations";
import { type Request, type Response } from "express";
import { ParamsDictionary } from "express-serve-static-core";

export const addToCart = async (
  req: Request<ParamsDictionary, any, addToCartPRoductDto>,
  res: Response,
) => {
  const { body } = req;

  const addedToCart = await addToCartService(body, req);

  return sendSuccess(res, "Product added to cart", addedToCart, 201);
};

export const getCart = async (req: Request, res: Response) => {
  const cartItems = await getCartService(req);

  return sendSuccess(res, "Products fetched successfully", cartItems, 200);
};
