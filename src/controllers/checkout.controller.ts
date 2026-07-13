import { checkoutService } from "@/services/checkout.service";
import { sendSuccess } from "@/utils/response.util";
import { type Request, type Response } from "express";

export const checkout = async (req: Request, res: Response) => {
  const { user } = req;

  const paymentIntent = await checkoutService(user._id);

  return sendSuccess(res, "Checkout successful", { paymentIntent }, 201);
};
