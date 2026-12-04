import mongoose, { Schema, type Model } from "mongoose";
import { PROJECT_PRIORITIES, PROJECT_STATUSES } from "@/types";
import type { ProjectPriority, ProjectStatus } from "@/types";

export interface IProject {
  title: string;
  clientName: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  dueDate?: Date;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    clientName: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: PROJECT_STATUSES,
      default: "Pending",
    },
    priority: {
      type: String,
      enum: PROJECT_PRIORITIES,
      default: "Medium",
    },
    dueDate: { type: Date },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
  },
  { timestamps: true },
);

const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default Project;
