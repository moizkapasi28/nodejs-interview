import { IUser, UserModel } from "@/models/user.model";
import { ApiError } from "@/utils/apiError.util";
import { LoginDto, RegisterDto } from "@/validations/auth.validations";
import bcrypt from "bcrypt";
import { generateAuthTokensService } from "./token.service";
import { IAuthTokens } from "@/types/auth.types";

export const registerUserService = async (
  payload: RegisterDto,
): Promise<IUser> => {
  const { email, fullName, password } = payload;

  const existingUser = await UserModel.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "User already registered");
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const newUser = await UserModel.create({
    email,
    fullName,
    password: hashPassword,
  });

  if (!newUser) {
    throw new ApiError(400, "Registration Failed");
  }

  const userObj = newUser.toObject();

  const { password: _password, ...user } = userObj as any;
  return user as IUser;
};

export const loginUserService = async (
  payload: LoginDto,
): Promise<{
  user: IUser;
  tokens: IAuthTokens;
}> => {
  const { email, password } = payload;

  const existingUser = await UserModel.findOne({ email });

  if (!existingUser) throw new ApiError(404, "Invalid email or password");

  const isPasswordValid = await bcrypt.compare(password, existingUser.password);

  if (!isPasswordValid) throw new ApiError(404, "Invalid email or password");

  const tokens = await generateAuthTokensService(existingUser);

  const userObj = existingUser.toObject();

  const { password: _password, ...user } = userObj as any;

  return { user: user as IUser, tokens: tokens as IAuthTokens };
};
