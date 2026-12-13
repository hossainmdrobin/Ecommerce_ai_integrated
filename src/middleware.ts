import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getTokenFromCookies, verifyToken } from "@/lib/auth";

export const config = {
  matcher: ["/dashboard/:path*"],
};

export function middleware(req: NextRequest) {
  const token = getTokenFromCookies(req.headers.get("cookie"));

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    verifyToken<{ id: string; email: string; role: string }>(token);
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}
