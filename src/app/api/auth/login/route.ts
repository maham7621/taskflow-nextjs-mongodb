import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { setSessionCookie } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { errorResponse, readJsonBody } from "@/lib/http";
import { getValidationMessage, loginSchema } from "@/lib/validation";
import User from "@/models/User";

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(getValidationMessage(parsed.error), 400);
  }

  await connectToDatabase();
  const user = await User.findOne({ email: parsed.data.email.toLowerCase() })
    .select("+passwordHash name email")
    .lean();
  if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
    return errorResponse("Email or password is incorrect.", 401);
  }

  await setSessionCookie(user._id.toString());
  return NextResponse.json({
    user: { id: user._id.toString(), name: user.name, email: user.email },
  });
}
