import { NextResponse } from "next/server";
import { connectDB } from "@/models/db";
import { Owner } from "@/models/Owner";
import { getTokenFromCookies, verifyToken } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request): Promise<NextResponse> {
  const token = getTokenFromCookies(req.headers.get("cookie"));
  if (!token) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  let payload: { id: string; email: string; role: string };
  try {
    payload = verifyToken<{ id: string; email: string; role: string }>(token);
  } catch {
    return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 });
  }

  await connectDB();

  const owner = await Owner.findById(payload.id)
    .select("email role isActive lastLoginAt")
    .lean();

  if (!owner || !owner.isActive) {
    return NextResponse.json({ error: "Account not found or inactive" }, { status: 401 });
  }

  return NextResponse.json({
    user: {
      id: owner._id.toString(),
      email: owner.email,
      role: owner.role,
      isActive: owner.isActive,
      lastLoginAt: owner.lastLoginAt,
    },
  });
}
