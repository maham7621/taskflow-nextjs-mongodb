import { CheckCircle2, CircleDashed, Layers3 } from "lucide-react";
import type { ProjectData } from "@/types";

export default function StatsCards({ projects }: { projects: ProjectData[] }) {
  const stats = [
    { label: "Total projects", value: projects.length, icon: Layers3, color: "bg-violet-50 text-brand" },
    { label: "In progress", value: projects.filter((project) => project.status === "In Progress").length, icon: CircleDashed, color: "bg-amber-50 text-amber-600" },
    { label: "Completed", value: projects.filter((project) => project.status === "Completed").length, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <article className="stat-card" key={label}>
          <span className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}><Icon size={20} /></span>
          <div className="ml-4"><p className="text-2xl font-bold tracking-tight">{value}</p><p className="mt-1 text-sm text-muted">{label}</p></div>
        </article>
      ))}
    </div>
  );
}
