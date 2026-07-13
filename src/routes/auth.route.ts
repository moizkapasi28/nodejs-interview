import { login, register } from "@/controllers/auth.controller";
import { authenticate } from "@/middleware/authentication.middleware";
import validate from "@/middleware/validate.middleware";
import { asyncHandler } from "@/utils/asyncHandler.util";
import { loginSchema, registerSchema } from "@/validations/auth.validations";
import { Router } from "express";

const authRouter = Router();

authRouter.post(
  "/register",
  authenticate,
  validate(registerSchema),
  asyncHandler(register),
);
authRouter.post("/login", validate(loginSchema), asyncHandler(login));

export default authRouter;
