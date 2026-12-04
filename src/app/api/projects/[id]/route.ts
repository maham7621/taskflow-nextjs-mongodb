import mongoose from "mongoose";
import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { errorResponse, readJsonBody } from "@/lib/http";
import { serializeProject } from "@/lib/project-response";
import { getValidationMessage, updateProjectSchema } from "@/lib/validation";
import Project from "@/models/Project";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("Authentication required.", 401);
  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) return errorResponse("Invalid project ID.", 400);

  const parsed = updateProjectSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) {
    return errorResponse(getValidationMessage(parsed.error), 400);
  }

  const { dueDate, ...fields } = parsed.data;
  const update: { $set: Record<string, unknown>; $unset?: Record<string, 1> } = {
    $set: fields,
  };
  if (dueDate) {
    update.$set.dueDate = new Date(dueDate);
  } else if (dueDate === "") {
    update.$unset = { dueDate: 1 };
  }

  await connectToDatabase();
  const project = await Project.findOneAndUpdate(
    { _id: id, userId: user.id },
    update,
    { new: true, runValidators: true },
  ).lean();
  if (!project) return errorResponse("Project not found.", 404);

  return NextResponse.json({ project: serializeProject(project) });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("Authentication required.", 401);
  const { id } = await context.params;
  if (!mongoose.isValidObjectId(id)) return errorResponse("Invalid project ID.", 400);

  await connectToDatabase();
  const project = await Project.findOneAndDelete({ _id: id, userId: user.id });
  if (!project) return errorResponse("Project not found.", 404);

  return NextResponse.json({ success: true });
}
