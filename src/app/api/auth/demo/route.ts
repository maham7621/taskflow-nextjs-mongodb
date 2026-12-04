import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { setSessionCookie } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { errorResponse } from "@/lib/http";
import Project from "@/models/Project";
import User from "@/models/User";

export async function POST() {
  if (process.env.DEMO_LOGIN_ENABLED !== "true") {
    return errorResponse("Demo login is not enabled.", 404);
  }

  const email = process.env.DEMO_USER_EMAIL?.trim().toLowerCase();
  if (!email) {
    throw new Error("DEMO_USER_EMAIL is required when demo login is enabled.");
  }

  await connectToDatabase();
  let user = await User.findOne({ email }).select("+isDemo");
  if (user && !user.isDemo) {
    return errorResponse("The configured demo email is already in use.", 409);
  }

  if (!user) {
    try {
      user = await User.create({
        name: "TaskFlow Demo",
        email,
        passwordHash: await bcrypt.hash(crypto.randomUUID(), 12),
        isDemo: true,
      });
    } catch (error) {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === 11000
      ) {
        user = await User.findOne({ email }).select("+isDemo");
      } else {
        throw error;
      }
    }
  }

  if (!user || !user.isDemo) {
    return errorResponse("The configured demo account could not be created.", 409);
  }

  const hasProjects = await Project.exists({ userId: user._id });
  if (!hasProjects) {
    await Project.insertMany([
      {
        userId: user._id,
        title: "Website redesign",
        clientName: "Northstar Studio",
        description: "Refresh the marketing site and improve the mobile experience.",
        status: "In Progress",
        priority: "High",
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 9),
      },
      {
        userId: user._id,
        title: "Spring campaign assets",
        clientName: "Fern & Field",
        description: "Prepare a coordinated set of launch graphics and landing copy.",
        status: "Pending",
        priority: "Medium",
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 18),
      },
      {
        userId: user._id,
        title: "Customer portal rollout",
        clientName: "Lumen Works",
        description: "Final QA and hand-off for the new customer portal.",
        status: "Completed",
        priority: "Low",
        dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
      },
    ]);
  }

  await setSessionCookie(user.id);
  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email },
  });
}
