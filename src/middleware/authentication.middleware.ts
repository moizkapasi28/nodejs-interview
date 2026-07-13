import { NextFunction, Request, Response } from "express";
import { verifyTokenService } from "../services/token.service";

import { ApiError } from "../utils/apiError.util";
import { asyncHandler } from "../utils/asyncHandler.util";
import { UserModel } from "@/models/user.model";

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

export const authenticate = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Please authenticate");
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new ApiError(401, "Please authenticate");
    }

    try {
      const tokenDoc = await verifyTokenService(token, "access");

      const user = await UserModel.findById(tokenDoc.userId);

      if (!user) {
        throw new ApiError(401, "Please authenticate");
      }

      req.user = user;

      next();
    } catch (error) {
      throw new ApiError(401, "Please authenticate");
    }
  },
);
