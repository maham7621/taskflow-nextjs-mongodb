import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import type { ProjectData } from "@/types";

interface ProjectCardProps {
  project: ProjectData;
  onEdit: (project: ProjectData) => void;
  onDelete: (project: ProjectData) => void;
}

const statusClass = {
  Pending: "status-pending",
  "In Progress": "status-progress",
  Completed: "status-completed",
};

const priorityClass = {
  Low: "priority-low",
  Medium: "priority-medium",
  High: "priority-high",
};

export default function ProjectCard({ project, onEdit, onDelete }: ProjectCardProps) {
  const dueDate = project.dueDate
    ? new Date(`${project.dueDate.slice(0, 10)}T00:00:00`).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <article className="project-card group">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold uppercase tracking-wide text-slate-400">{project.clientName}</p>
          <h3 className="mt-2 truncate text-base font-bold tracking-tight text-ink">{project.title}</h3>
        </div>
        <span className={`status-pill shrink-0 ${statusClass[project.status]}`}>{project.status}</span>
      </div>
      <p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 text-muted">
        {project.description || "No project notes yet."}
      </p>
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`text-xs font-semibold ${priorityClass[project.priority]}`}>
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current align-middle" />
            {project.priority} priority
          </span>
          {dueDate && <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400"><CalendarDays size={13} /> {dueDate}</span>}
        </div>
        <div className="flex items-center gap-1 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
          <button className="icon-button" type="button" aria-label={`Edit ${project.title}`} onClick={() => onEdit(project)}><Pencil size={15} /></button>
          <button className="icon-button text-rose-500 hover:bg-rose-50" type="button" aria-label={`Delete ${project.title}`} onClick={() => onDelete(project)}><Trash2 size={15} /></button>
        </div>
      </div>
    </article>
  );
}
