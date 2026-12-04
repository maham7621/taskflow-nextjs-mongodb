import { redirect } from "next/navigation";
import { connectToDatabase } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Project from "@/models/Project";
import { serializeProject } from "@/lib/project-response";
import Dashboard from "@/components/Dashboard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  await connectToDatabase();
  const projects = await Project.find({ userId: user.id }).sort({ updatedAt: -1 }).lean();
  return <Dashboard user={user} initialProjects={projects.map(serializeProject)} />;
}
