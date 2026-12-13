import { NextResponse } from "next/server";
import { connectDB } from "@/models/db";
import { Owner } from "@/models/Owner";
import { loginSchema } from "@/validators/auth";
import {
  comparePassword,
  signToken,
  setAuthCookie,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request): Promise<NextResponse> {
  await connectDB();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { email, password } = parsed.data;

  const owner = await Owner.findOne({ email }).select("+passwordHash").lean();
  if (!owner) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 },
    );
  }

  const passwordHash = (owner as { passwordHash?: string }).passwordHash;
  if (!passwordHash) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 },
    );
  }

  const isValid = await comparePassword(password, passwordHash);
  if (!isValid) {
    return NextResponse.json(
      { error: "Invalid email or password" },
      { status: 401 },
    );
  }

  const token = signToken({
    id: owner._id.toString(),
    email: owner.email,
    role: owner.role,
  });

  const res = NextResponse.json({
    user: {
      id: owner._id.toString(),
      email: owner.email,
      role: owner.role,
    },
  });

  setAuthCookie(res.headers, token);

  return res;
}
