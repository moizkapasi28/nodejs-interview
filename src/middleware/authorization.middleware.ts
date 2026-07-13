import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/apiError.util";
import { asyncHandler } from "../utils/asyncHandler.util";

type UserRole = "customer" | "admin";

export const authorize = (...allowedRoles: UserRole[]) => {
  return asyncHandler(
    async (req: Request, res: Response, next: NextFunction) => {
      if (!req.user) {
        throw new ApiError(401, "Authentication required before authorization");
      }

      const userRole = String(req.user.role).trim() as UserRole;

      if (!allowedRoles.includes(userRole)) {
        throw new ApiError(
          403,
          "You do not have permission to perform this action",
        );
      }

      next();
    },
  );
};
