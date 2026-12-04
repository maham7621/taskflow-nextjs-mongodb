export const PROJECT_STATUSES = ["Pending", "In Progress", "Completed"] as const;
export const PROJECT_PRIORITIES = ["Low", "Medium", "High"] as const;

export type ProjectStatus = (typeof PROJECT_STATUSES)[number];
export type ProjectPriority = (typeof PROJECT_PRIORITIES)[number];

export interface ProjectData {
  _id: string;
  title: string;
  clientName: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectInput {
  title: string;
  clientName: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  dueDate?: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}
