import type { IProject } from "@/models/Project";
import type { ProjectData } from "@/types";

export function serializeProject(project: IProject & { _id: { toString(): string } }): ProjectData {
  return {
    _id: project._id.toString(),
    title: project.title,
    clientName: project.clientName,
    description: project.description,
    status: project.status,
    priority: project.priority,
    dueDate: project.dueDate?.toISOString(),
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  };
}
