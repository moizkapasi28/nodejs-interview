import { NextFunction, Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import { verifyTokenService } from "../services/token.service";
import { UserModel } from "@/models/user.model";
import { asyncHandler } from "../utils/asyncHandler.util";

declare global {
  namespace Express {
    interface Request {
      guestId?: string;
    }
  }
}

export const cartIdentity = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];
      if (token) {
        try {
          const tokenDoc = await verifyTokenService(token, "access");
          const user = await UserModel.findById(tokenDoc.userId);
          if (user) {
            req.user = user;
            return next();
          }
        } catch (error) {}
      }
    }

    if (req.cookies?.guest_token) {
      req.guestId = req.cookies.guest_token;
      return next();
    }

    const newGuestId = uuidv4();
    res.cookie("guest_token", newGuestId, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      sameSite: "lax",
    });
    req.guestId = newGuestId;
    next();
  },
);
