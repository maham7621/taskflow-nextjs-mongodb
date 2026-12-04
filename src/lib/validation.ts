import { z } from "zod";
import { PROJECT_PRIORITIES, PROJECT_STATUSES } from "@/types";

const dateOnlySchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
  }, "Enter a valid due date.");

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(254),
  password: z.string().min(8, "Password must be at least 8 characters.").max(72),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(254),
  password: z.string().min(1, "Enter your password.").max(72),
});

const projectFields = {
  title: z.string().trim().min(1, "Project title is required.").max(120),
  clientName: z.string().trim().min(1, "Client name is required.").max(120),
  description: z.string().trim().max(2000).optional(),
  status: z.enum(PROJECT_STATUSES),
  priority: z.enum(PROJECT_PRIORITIES),
  dueDate: z.union([
    z.literal(""),
    z.string().datetime(),
    dateOnlySchema,
  ]).optional(),
};

export const createProjectSchema = z.object(projectFields);
export const updateProjectSchema = z.object(projectFields).partial().refine(
  (value) => Object.keys(value).length > 0,
  "Provide at least one field to update.",
);

export function getValidationMessage(error: z.ZodError) {
  return error.issues[0]?.message ?? "Invalid request.";
}
