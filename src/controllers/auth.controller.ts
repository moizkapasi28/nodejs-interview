import { loginUserService, registerUserService } from "@/services/auth.service";
import { mergeGuestCartIntoUser } from "@/services/cart.service";
import { sendSuccess } from "@/utils/response.util";
import { LoginDto, RegisterDto } from "@/validations/auth.validations";
import { type Request, type Response } from "express";

export const register = async (
  req: Request<RegisterDto>,
  res: Response,
): Promise<Response> => {
  const { body } = req;

  const user = await registerUserService(body);

  return sendSuccess(res, "User registered successfully", { user }, 200);
};

export const login = async (
  req: Request<LoginDto>,
  res: Response,
): Promise<Response> => {
  const { body } = req;

  const user = await loginUserService(body);

  const guestId = req.cookies?.guest_token;
  await mergeGuestCartIntoUser(user.user._id, guestId);

  res.clearCookie("guest_token");

  return sendSuccess(res, "User logged in successfully", user, 200);
};
