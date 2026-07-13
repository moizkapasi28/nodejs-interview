import moment from "moment";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { IUser } from "@/models/user.model";
import mongoose from "mongoose";
import { TokenModel } from "@/models/token.model";

export const generateAuthTokensService = async (user: IUser) => {
  const tokenExpiryTime = process.env.JWT_ACCESS_EXPIRATION_MINUTES;
  const accessTokenExpires = moment().add(tokenExpiryTime, "minutes");

  const accessTokenJti = uuidv4();
  const accessToken = generateTokenService(
    user.id,
    accessTokenExpires,
    accessTokenJti,
  );

  await saveTokenService(accessTokenJti, user.id, "access", accessTokenExpires);

  const refreshTokenExpires = moment().add(
    process.env.JWT_REFRESH_EXPIRATION_DAYS,
    "days",
  );

  if (refreshTokenExpires.isBefore(moment())) {
    throw new Error("Refresh token expiration must be in the future");
  }
  const refreshTokenJti = uuidv4();
  const refreshToken = generateTokenService(
    user.id,
    refreshTokenExpires,
    refreshTokenJti,
  );

  await saveTokenService(
    refreshTokenJti,
    user.id,
    "refresh",
    refreshTokenExpires,
  );

  return {
    access: {
      token: accessToken,
      expires_at: accessTokenExpires.toDate(),
    },
    refresh: {
      token: refreshToken,
      expires_at: refreshTokenExpires.toDate(),
    },
  };
};

export const generateTokenService = (
  userId: string,
  expiresAt: moment.Moment,
  tokenIndentifier: string,
  secret: string = process.env.JWT_SECRET,
): string => {
  const payload = {
    sub: userId,
    jti: tokenIndentifier,
    exp: expiresAt.unix(),
  };

  return jwt.sign(payload, secret, { algorithm: "HS256" });
};

export const saveTokenService = async (
  jti: string,
  userId: string,
  tokenType: "access" | "refresh",
  expiresAt: moment.Moment,
  transaction?: mongoose.ClientSession,
) => {
  const options = transaction ? { session: transaction } : {};
  const [token] = await TokenModel.create(
    [
      {
        jti,
        userId,
        tokenType,
        expiresAt: expiresAt.toDate(),
      },
    ],
    options,
  );

  if (!token) throw new Error("Failed to save token");

  return token;
};

export const verifyTokenService = async (
  token: string,
  tokenType: "access" | "refresh",
  transaction?: mongoose.ClientSession,
) => {
  let payload: jwt.JwtPayload;

  try {
    payload = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as jwt.JwtPayload;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }

  const tokenDoc = await TokenModel.findOne({ jti: payload.jti }).session(
    transaction || null,
  );

  if (!tokenDoc) {
    throw new Error("Token not found please login again");
  }

  if (moment().isAfter(moment(tokenDoc.expiresAt))) {
    throw new Error("Token has expired");
  }

  return tokenDoc;
};
