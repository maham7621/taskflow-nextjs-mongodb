import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/db";
import { errorResponse, readJsonBody } from "@/lib/http";
import { setSessionCookie } from "@/lib/auth";
import { getValidationMessage, registerSchema } from "@/lib/validation";
import User from "@/models/User";

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(getValidationMessage(parsed.error), 400);
  }

  await connectToDatabase();
  const email = parsed.data.email.toLowerCase();
  if (await User.exists({ email })) {
    return errorResponse("An account with this email already exists.", 409);
  }

  try {
    const user = await User.create({
      name: parsed.data.name,
      email,
      passwordHash: await bcrypt.hash(parsed.data.password, 12),
    });
    await setSessionCookie(user.id);
    return NextResponse.json(
      { user: { id: user.id, name: user.name, email: user.email } },
      { status: 201 },
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000
    ) {
      return errorResponse("An account with this email already exists.", 409);
    }
    throw error;
  }
}
