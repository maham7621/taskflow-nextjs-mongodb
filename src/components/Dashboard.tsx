"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FolderPlus, Layers3, LogOut, Plus, Search, Sparkles } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";
import ProjectFormModal from "@/components/ProjectFormModal";
import StatsCards from "@/components/StatsCards";
import { PROJECT_STATUSES, type ProjectData, type ProjectInput, type SessionUser } from "@/types";

interface DashboardProps {
  user: SessionUser;
  initialProjects: ProjectData[];
}

interface ApiResult {
  error?: string;
  project?: ProjectData;
  projects?: ProjectData[];
}

export default function Dashboard({ user, initialProjects }: DashboardProps) {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All projects");
  const [modalProject, setModalProject] = useState<ProjectData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [modalError, setModalError] = useState("");
  const [pageError, setPageError] = useState("");

  const visibleProjects = useMemo(() => {
    const normalized = search.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesStatus = status === "All projects" || project.status === status;
      const matchesSearch = !normalized || `${project.title} ${project.clientName}`.toLowerCase().includes(normalized);
      return matchesStatus && matchesSearch;
    });
  }, [projects, search, status]);

  function openCreate() {
    setModalError("");
    setModalProject(null);
    setModalOpen(true);
  }

  function openEdit(project: ProjectData) {
    setModalError("");
    setModalProject(project);
    setModalOpen(true);
  }

  async function saveProject(data: ProjectInput) {
    setBusy(true);
    setModalError("");
    try {
      const response = await fetch(modalProject ? `/api/projects/${modalProject._id}` : "/api/projects", {
        method: modalProject ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as ApiResult;
      if (!response.ok || !result.project) {
        setModalError(result.error ?? "Could not save this project.");
        return;
      }
      setProjects((current) => modalProject
        ? current.map((item) => item._id === result.project!._id ? result.project! : item)
        : [result.project!, ...current]);
      setModalOpen(false);
    } catch {
      setModalError("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteProject(project: ProjectData) {
    if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
    setPageError("");
    try {
      const response = await fetch(`/api/projects/${project._id}`, { method: "DELETE" });
      const result = (await response.json()) as ApiResult;
      if (!response.ok) {
        setPageError(result.error ?? "Could not delete this project.");
        return;
      }
      setProjects((current) => current.filter((item) => item._id !== project._id));
    } catch {
      setPageError("Could not reach the server. Check your connection and try again.");
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.assign("/login");
  }

  return (
    <main className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 lg:px-10">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white"><Layers3 size={19} /></span>
            <span className="text-xl text-ink">taskflow</span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block"><p className="text-sm font-semibold text-ink">{user.name}</p><p className="text-xs text-slate-400">{user.email}</p></div>
            <button type="button" className="icon-button" aria-label="Log out" title="Log out" onClick={logout}><LogOut size={17} /></button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-9 lg:px-10 lg:pt-12">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand"><Sparkles size={14} /> Your workspace</div>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Good to see you, {user.name.split(" ")[0]}.</h1>
            <p className="mt-2 text-sm text-muted">Here&apos;s what&apos;s happening across your client work.</p>
          </div>
          <button type="button" className="button-primary" onClick={openCreate}><Plus size={18} /> New project</button>
        </div>

        <div className="mt-8"><StatsCards projects={projects} /></div>

        <section className="mt-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div><h2 className="text-xl font-bold tracking-tight">Your projects</h2><p className="mt-1 text-sm text-muted">Keep an eye on every moving piece.</p></div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <label className="search-field">
                <Search size={16} className="shrink-0 text-slate-400" />
                <input type="search" aria-label="Search projects" placeholder="Search title or client..." value={search} onChange={(event) => setSearch(event.target.value)} />
              </label>
              <select className="filter-select" aria-label="Filter by status" value={status} onChange={(event) => setStatus(event.target.value)}>
                <option>All projects</option>
                {PROJECT_STATUSES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
          </div>
          {pageError && <p className="form-error mt-4" role="alert">{pageError}</p>}
          {visibleProjects.length > 0 ? (
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleProjects.map((project) => <ProjectCard key={project._id} project={project} onEdit={openEdit} onDelete={deleteProject} />)}
            </div>
          ) : projects.length > 0 ? (
            <div className="empty-state mt-5"><Search size={25} className="text-slate-300" /><h3>No matching projects</h3><p>Try another search or status filter.</p><button className="button-secondary mt-4" type="button" onClick={() => { setSearch(""); setStatus("All projects"); }}>Clear filters</button></div>
          ) : (
            <div className="empty-state mt-5"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-50 text-brand"><FolderPlus size={23} /></span><h3>Your next project starts here</h3><p>Add a client project to organize its status, priority, and due date.</p><button className="button-primary mt-4" type="button" onClick={openCreate}><Plus size={17} /> Create your first project</button></div>
          )}
        </section>
      </div>
      {modalOpen && <ProjectFormModal project={modalProject} busy={busy} error={modalError} onClose={() => setModalOpen(false)} onSubmit={saveProject} />}
    </main>
  );
}
