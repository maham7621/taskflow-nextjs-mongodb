import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { connectToDatabase } from "@/lib/db";
import { errorResponse, readJsonBody } from "@/lib/http";
import { serializeProject } from "@/lib/project-response";
import { createProjectSchema, getValidationMessage } from "@/lib/validation";
import Project from "@/models/Project";
import { PROJECT_STATUSES } from "@/types";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim();
  const status = searchParams.get("status");
  if (status && !PROJECT_STATUSES.some((value) => value === status)) {
    return errorResponse("Invalid project status.", 400);
  }

  await connectToDatabase();
  const filter: Record<string, unknown> = { userId: user.id };
  if (status) filter.status = status;
  if (query) {
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = [
      { title: { $regex: escaped, $options: "i" } },
      { clientName: { $regex: escaped, $options: "i" } },
    ];
  }

  const projects = await Project.find(filter).sort({ updatedAt: -1 }).lean();
  return NextResponse.json({ projects: projects.map(serializeProject) });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return errorResponse("Authentication required.", 401);

  const parsed = createProjectSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) {
    return errorResponse(getValidationMessage(parsed.error), 400);
  }

  await connectToDatabase();
  const { dueDate, ...fields } = parsed.data;
  const project = await Project.create({
    ...fields,
    userId: user.id,
    dueDate: dueDate ? new Date(dueDate) : undefined,
  });

  return NextResponse.json({ project: serializeProject(project) }, { status: 201 });
}
