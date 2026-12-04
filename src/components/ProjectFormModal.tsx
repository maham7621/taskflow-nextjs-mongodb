"use client";

import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { PROJECT_PRIORITIES, PROJECT_STATUSES, type ProjectData, type ProjectInput } from "@/types";

interface ProjectFormModalProps {
  project: ProjectData | null;
  busy: boolean;
  error: string;
  onClose: () => void;
  onSubmit: (data: ProjectInput) => void;
}

export default function ProjectFormModal({
  project,
  busy,
  error,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<(typeof PROJECT_STATUSES)[number]>("Pending");
  const [priority, setPriority] = useState<(typeof PROJECT_PRIORITIES)[number]>("Medium");
  const [dueDate, setDueDate] = useState("");

  useEffect(() => {
    setTitle(project?.title ?? "");
    setClientName(project?.clientName ?? "");
    setDescription(project?.description ?? "");
    setStatus(project?.status ?? "Pending");
    setPriority(project?.priority ?? "Medium");
    setDueDate(project?.dueDate?.slice(0, 10) ?? "");
  }, [project]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ title, clientName, description, status, priority, dueDate });
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !busy) onClose();
    }}>
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
        <div className="flex items-start justify-between">
          <div>
            <p className="eyebrow">{project ? "Project details" : "New work"}</p>
            <h2 id="project-modal-title" className="mt-1 text-xl font-bold tracking-tight">{project ? "Edit project" : "Create a project"}</h2>
          </div>
          <button type="button" onClick={onClose} disabled={busy} className="icon-button" aria-label="Close dialog"><X size={18} /></button>
        </div>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="form-label">Project title
              <input className="form-input" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} required autoFocus placeholder="Website redesign" />
            </label>
            <label className="form-label">Client name
              <input className="form-input" value={clientName} onChange={(event) => setClientName(event.target.value)} maxLength={120} required placeholder="Client or company" />
            </label>
          </div>
          <label className="form-label">Description <span className="font-normal text-slate-400">(optional)</span>
            <textarea className="form-input min-h-24 resize-y" value={description} onChange={(event) => setDescription(event.target.value)} maxLength={2000} placeholder="A few details about the work..." />
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="form-label">Status
              <select className="form-input" value={status} onChange={(event) => setStatus(event.target.value as typeof status)}>
                {PROJECT_STATUSES.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="form-label">Priority
              <select className="form-input" value={priority} onChange={(event) => setPriority(event.target.value as typeof priority)}>
                {PROJECT_PRIORITIES.map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="form-label">Due date <span className="font-normal text-slate-400">(optional)</span>
              <input className="form-input" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} />
            </label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button type="button" className="button-secondary" onClick={onClose} disabled={busy}>Cancel</button>
            <button type="submit" className="button-primary" disabled={busy}>{busy ? "Saving..." : project ? "Save changes" : "Create project"}</button>
          </div>
        </form>
      </section>
    </div>
  );
}
