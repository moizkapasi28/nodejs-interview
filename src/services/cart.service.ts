import { CartModel } from "@/models/cart.model";
import { ProductModel } from "@/models/product.model";
import { ApiError } from "@/utils/apiError.util";
import { addToCartPRoductDto } from "@/validations/cart.validations";
import { type Request, type Response } from "express";
import { Types } from "mongoose";

function getCartFilter(req: Request) {
  return req.user ? { userId: req.user._id } : { guestId: req.guestId };
}

export const addToCartService = async (
  payload: addToCartPRoductDto,
  req: Request,
) => {
  const { id, quantity } = payload;

  const product = await ProductModel.findById(id);

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  const filter = getCartFilter(req);
  let cart = await CartModel.findOne(filter);

  if (!cart) {
    cart = await CartModel.create({ ...filter, items: [] });
  }

  const existingItem = cart.items.find(
    (item) => item.productId.toString() === id,
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ productId: product._id, quantity, price: product.price });
  }

  return await cart.save();
};

export const getCartService = async (req: Request) => {
  const filter = getCartFilter(req);
  const cart = await CartModel.findOne(filter)
    .populate("items.productId")
    .exec();
  return cart;
};

export async function mergeGuestCartIntoUser(
  userId: Types.ObjectId,
  guestId?: string,
) {
  if (!guestId) return;

  const guestCart = await CartModel.findOne({ guestId });
  if (!guestCart || guestCart.items.length === 0) return;

  let userCart = await CartModel.findOne({ userId });

  if (!userCart) {
    guestCart.userId = userId;
    guestCart.guestId = null;
    await guestCart.save();
    return;
  }

  for (const guestItem of guestCart.items) {
    const existing = userCart.items.find(
      (i) => i.productId.toString() === guestItem.productId.toString(),
    );
    if (existing) {
      existing.quantity += guestItem.quantity;
    } else {
      userCart.items.push(guestItem);
    }
  }

  await userCart.save();
  await guestCart.deleteOne();
}
