import { NextResponse } from "next/server";
import { connectDB } from "@/models/db";
import { Owner } from "@/models/Owner";
import { signupSchema } from "@/validators/auth";
import { hashPassword, signToken, setAuthCookie } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request): Promise<NextResponse> {
  await connectDB();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = signupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const { email, password, role } = parsed.data;

  const existing = await Owner.findOne({ email }).lean();
  if (existing) {
    return NextResponse.json(
      { error: "An account with this email already exists" },
      { status: 409 },
    );
  }

  const passwordHash = await hashPassword(password);

  const owner = await Owner.create({
    email,
    passwordHash,
    role,
    isActive: true,
  });

  const token = signToken({
    id: owner._id.toString(),
    email: owner.email,
    role: owner.role,
  });

  const res = NextResponse.json(
    {
      user: {
        id: owner._id.toString(),
        email: owner.email,
        role: owner.role,
      },
    },
    { status: 201 },
  );

  setAuthCookie(res.headers, token);

  return res;
}
