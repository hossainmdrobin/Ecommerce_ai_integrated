import bcrypt from "bcryptjs";
import jwt, { SignOptions, VerifyOptions } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = (process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"]) ?? "7d";

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in .env.local");
}

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 12);
};

export const comparePassword = async (
  plain: string,
  hash: string,
): Promise<boolean> => {
  return bcrypt.compare(plain, hash);
};

export const signToken = (payload: object): string => {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
};

export const verifyToken = <T = unknown>(
  token: string,
  options?: VerifyOptions,
): T => {
  return jwt.verify(token, JWT_SECRET, options) as T;
};

export const AUTH_COOKIE_NAME = "owner_token";

export const setAuthCookie = (
  headers: Headers,
  token: string,
  options?: { maxAge?: number; path?: string; domain?: string },
): void => {
  const maxAge = options?.maxAge ?? 7 * 24 * 60 * 60;
  const path = options?.path ?? "/";
  const domain = options?.domain ?? "";

  const cookieParts = [
    `${AUTH_COOKIE_NAME}=${token}`,
    `HttpOnly`,
    `Path=${path}`,
    `Max-Age=${maxAge}`,
    `SameSite=Strict`,
  ];

  if (process.env.NODE_ENV === "production") {
    cookieParts.push("Secure");
  }

  if (domain) {
    cookieParts.push(`Domain=${domain}`);
  }

  headers.append("Set-Cookie", cookieParts.join("; "));
};

export const clearAuthCookie = (headers: Headers): void => {
  headers.append(
    "Set-Cookie",
    `${AUTH_COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict${
      process.env.NODE_ENV === "production" ? "; Secure" : ""
    }`,
  );
};

export const getTokenFromCookies = (cookieHeader: string | null): string | null => {
  if (!cookieHeader) {
    return null;
  }

  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${AUTH_COOKIE_NAME}=`));

  if (!match) {
    return null;
  }

  return match.split("=", 2)[1];
};

export interface AuthUser {
  id: string;
  email: string;
  role: string;
}
